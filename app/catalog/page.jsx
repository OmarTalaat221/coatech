"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { init } from "@embedpdf/pdfium";


let HTMLFlipBook;
try { HTMLFlipBook = require("react-pageflip").default; } catch { HTMLFlipBook = null; }

let pdfiumInstance = null;
async function initializePdfium() {
  if (pdfiumInstance) return pdfiumInstance;

  
  const candidates = ["/pdfium.wasm", "https://cdn.jsdelivr.net/npm/@embedpdf/pdfium/dist/pdfium.wasm"];
  let wasmBinary = null;
  for (const url of candidates) {
    try {
      const r = await fetch(url, { cache: "force-cache" });
      if (r.ok) { wasmBinary = await r.arrayBuffer(); break; }
    } catch {}
  }
  if (!wasmBinary) throw new Error("Could not load pdfium.wasm");

  const mod = await init({ wasmBinary });
  mod.PDFiumExt_Init();
  pdfiumInstance = mod;
  return mod;
}

async function loadPdfDocument(pdfBytes) {
  const pdfium = await initializePdfium();

  const filePtr = pdfium.pdfium.wasmExports.malloc(pdfBytes.length);
  pdfium.pdfium.HEAPU8.set(pdfBytes, filePtr);

  const docPtr = pdfium.FPDF_LoadMemDocument(filePtr, pdfBytes.length, 0);
  if (!docPtr) {
    const code = pdfium.FPDF_GetLastError();
    pdfium.pdfium.wasmExports.free(filePtr);
    if (code === 4) throw new Error("PDF is password-protected");
    throw new Error("Failed to load PDF (code " + code + ")");
  }

  const pageCount = pdfium.FPDF_GetPageCount(docPtr);

  return {
    pageCount,
    async renderPage(pageIndex, scale = 1.35, rotation = 0, canvas, dpr = window.devicePixelRatio || 1) {
      const pagePtr = pdfium.FPDF_LoadPage(docPtr, pageIndex);
      if (!pagePtr) throw new Error(`Failed to load page ${pageIndex}`);
      try {
        const widthPt = pdfium.FPDF_GetPageWidthF(pagePtr);
        const heightPt = pdfium.FPDF_GetPageHeightF(pagePtr);

        let rotateFlag = 0;
        if (rotation === 90) rotateFlag = 1;
        else if (rotation === 180) rotateFlag = 2;
        else if (rotation === 270) rotateFlag = 3;

        const effScale = scale * dpr;
        let w = Math.floor(widthPt * effScale);
        let h = Math.floor(heightPt * effScale);
        if (rotation === 90 || rotation === 270) [w, h] = [h, w];

        const bmp = pdfium.FPDFBitmap_Create(w, h, 0);
        if (!bmp) throw new Error("Failed to create bitmap");

        try {
          pdfium.FPDFBitmap_FillRect(bmp, 0, 0, w, h, 0xffffffff);
          pdfium.FPDF_RenderPageBitmap(bmp, pagePtr, 0, 0, w, h, rotateFlag, 16); 

          const bufPtr = pdfium.FPDFBitmap_GetBuffer(bmp);
          const size = w * h * 4;
          const rgbaCopy = new Uint8Array(
            pdfium.pdfium.HEAPU8.buffer,
            pdfium.pdfium.HEAPU8.byteOffset + bufPtr,
            size
          ).slice(); 

          canvas.width = w; canvas.height = h;
          canvas.style.width = `${w / dpr}px`;
          canvas.style.height = `${h / dpr}px`;
          const ctx = canvas.getContext("2d");
          ctx.putImageData(new ImageData(new Uint8ClampedArray(rgbaCopy.buffer), w, h), 0, 0);

          return {
            cssWidth: w / dpr,
            cssHeight: h / dpr,
            pixelWidth: w,
            pixelHeight: h,
          };
        } finally {
          pdfium.FPDFBitmap_Destroy(bmp);
        }
      } finally {
        pdfium.FPDF_ClosePage(pagePtr);
      }
    },
    close() {
      pdfium.FPDF_CloseDocument(docPtr);
      pdfium.pdfium.wasmExports.free(filePtr);
    }
  };
}


const newId = () => Math.random().toString(36).slice(2);

const Btn = (props) => (
  <button
    {...props}
    style={{
      padding: "8px 10px",
      border: "1px solid #e5e7eb",
      background: "#fff",
      borderRadius: 8,
      cursor: "pointer",
      ...(props.style || {}),
    }}
  />
);
const Input = (props) => (
  <input
    {...props}
    style={{
      padding: "8px 10px",
      border: "1px solid #e5e7eb",
      borderRadius: 8,
      ...(props.style || {}),
    }}
  />
);

export default function FlipPdfReaderPdfiumWithAnnots({ fileUrl = "", showCover = true }) {
  const flipRef = useRef(null);

  const [pages, setPages] = useState([]); 
  const [pageCount, setPageCount] = useState(0);
  const [scale, setScale] = useState(1.35);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [src, setSrc] = useState(fileUrl);
  const [urlFile, setUrlFile] = useState(null);

  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const fileParam = params.get('file');
      if (fileParam) {
        setUrlFile(fileParam);
      }
    }
  }, []);
  
  const actualFile = urlFile || fileUrl;

  
  const [annots, setAnnots] = useState({});
  const [tool, setTool] = useState("select"); 
  const [color, setColor] = useState("#fbbf24"); 
  const [opacity, setOpacity] = useState(0.35);
  const [stroke, setStroke] = useState(3);

  
  const [drag, setDrag] = useState(null); 
  const [penPath, setPenPath] = useState(null); 
  const pendingImgRef = useRef(null); 

  const hasBook = useMemo(() => HTMLFlipBook && pages.length > 0, [pages.length]);

  const renderAllPages = useCallback(async (bytes) => {
    setErr(""); setLoading(true); setPages([]);
    let doc;
    try {
      doc = await loadPdfDocument(bytes);
      setPageCount(doc.pageCount);

      const out = [];
      for (let i = 0; i < doc.pageCount; i += 1) {
        const canvas = document.createElement("canvas");
        const meta = await doc.renderPage(i, scale, 0, canvas);
        out.push({
          src: canvas.toDataURL("image/jpeg", 0.92),
          w: meta.cssWidth,
          h: meta.cssHeight,
        });
      }
      setPages(out);
    } catch (e) {
      console.error(e);
      setErr(e.message || "Failed to load/render PDF");
    } finally {
      doc?.close?.();
      setLoading(false);
    }
  }, [scale]);

  useEffect(() => {
    if (!actualFile) return;
    (async () => {
      const r = await fetch(actualFile);
      const buf = new Uint8Array(await r.arrayBuffer());
      await renderAllPages(buf);
    })();
  }, [actualFile, renderAllPages]);

  const onPickFile = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const buf = new Uint8Array(await f.arrayBuffer());
    await renderAllPages(buf);
  };

  const goPrev = () => flipRef.current?.pageFlip?.()?.flipPrev();
  const goNext = () => flipRef.current?.pageFlip?.()?.flipNext();
  const zoomIn = () => setScale((s) => Math.min(3, s + 0.2));
  const zoomOut = () => setScale((s) => Math.max(0.8, s - 0.2));

  const addAnnot = (page, a) => {
    setAnnots((m) => ({ ...m, [page]: [...(m[page] || []), a] }));
  };
  const updateAnnot = (page, id, patch) => {
    setAnnots((m) => ({
      ...m,
      [page]: (m[page] || []).map((x) => (x.id === id ? { ...x, ...patch } : x)),
    }));
  };
  const deleteAnnot = (page, id) => {
    setAnnots((m) => ({
      ...m,
      [page]: (m[page] || []).filter((x) => x.id !== id),
    }));
  };

  const toNorm = (e, pageIndex, viewW, viewH) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    
    return { x: Math.max(0, Math.min(1, x)), y: Math.max(0, Math.min(1, y)) };
  };

  const onDown = (e, pageIndex, pageW, pageH) => {
    if (tool === "select") return;
    const { x, y } = toNorm(e, pageIndex, pageW, pageH);

    if (tool === "highlight" || tool === "link") {
      const id = newId();
      setDrag({ page: pageIndex, startX: x, startY: y, id, mode: tool });
      const base = { id, x, y, w: 0, h: 0 };
      if (tool === "highlight") {
        addAnnot(pageIndex, { ...base, type: "highlight", color, opacity });
      } else {
        addAnnot(pageIndex, { ...base, type: "link", url: "" });
      }
    }

    if (tool === "pen") {
      const id = newId();
      const path = { id, type: "pen", points: [{ x, y }], color, stroke, opacity: 1 };
      setPenPath({ page: pageIndex, id });
      addAnnot(pageIndex, path);
    }

    if (tool === "note") {
      const text = prompt("Note text:");
      if (text && text.trim()) {
        addAnnot(pageIndex, { id: newId(), type: "note", x, y, text: text.trim() });
      }
    }

    if (tool === "embedImage") {
      
      const dataUrl = pendingImgRef.current;
      if (!dataUrl) {
        
        const input = document.createElement("input");
        input.type = "file"; input.accept = "image/*";
        input.onchange = async () => {
          const f = input.files?.[0];
          if (!f) return;
          const url = await fileToDataURL(f);
          pendingImgRef.current = url;
          
          alert("Image ready. Click on the page to place it.");
        };
        input.click();
      } else {
        addAnnot(pageIndex, {
          id: newId(),
          type: "embedImage",
          x, y,
          w: 0.3, h: 0.3, 
          dataUrl,
        });
        pendingImgRef.current = null;
      }
    }

    if (tool === "embedVideo") {
      const url = prompt("Video URL (YouTube, MP4, etc.):");
      if (url && url.trim()) {
        addAnnot(pageIndex, {
          id: newId(),
          type: "embedVideo",
          x, y,
          w: 0.5, h: 0.28,
          srcUrl: url.trim(),
        });
      }
    }

    if (tool === "eraser") {
      
      const list = annots[pageIndex] || [];
      if (!list.length) return;
      const withC = list.map((a) => {
        const cx = a.x + (a.w ? a.w / 2 : 0);
        const cy = a.y + (a.h ? a.h / 2 : 0);
        const dx = cx - x, dy = cy - y;
        const d2 = dx * dx + dy * dy;
        return [d2, a];
      }).sort((a, b) => a[0] - b[0]);
      if (withC.length) deleteAnnot(pageIndex, withC[0][1].id);
    }
  };

  const onMove = (e, pageIndex, pageW, pageH) => {
    if (drag && drag.page === pageIndex) {
      const { x, y } = toNorm(e, pageIndex, pageW, pageH);
      const dx = x - drag.startX;
      const dy = y - drag.startY;
      const id = drag.id;

      if (drag.mode === "highlight") {
        updateAnnot(pageIndex, id, {
          x: Math.min(drag.startX, x),
          y: Math.min(drag.startY, y),
          w: Math.abs(dx),
          h: Math.abs(dy),
          color, opacity,
        });
      }
      if (drag.mode === "link") {
        updateAnnot(pageIndex, id, {
          x: Math.min(drag.startX, x),
          y: Math.min(drag.startY, y),
          w: Math.abs(dx),
          h: Math.abs(dy),
        });
      }
    }

    if (penPath && penPath.page === pageIndex) {
      const { x, y } = toNorm(e, pageIndex, pageW, pageH);
      setAnnots((m) => ({
        ...m,
        [pageIndex]: (m[pageIndex] || []).map((a) =>
          a.id === penPath.id ? { ...a, points: [...a.points, { x, y }] } : a
        ),
      }));
    }
  };

  const onUp = (e, pageIndex) => {
    if (drag?.page === pageIndex) setDrag(null);
    if (penPath?.page === pageIndex) setPenPath(null);
  };

  
  const startMove = (pageIndex, id, e) => {
    e.stopPropagation();
    const target = e.currentTarget.closest("svg");
    const rect = target.getBoundingClientRect();
    const x0 = (e.clientX - rect.left) / rect.width;
    const y0 = (e.clientY - rect.top) / rect.height;
    setDrag({ page: pageIndex, id, startX: x0, startY: y0, mode: "move" });
  };
  const moveMove = (pageIndex, e) => {
    if (!drag || drag.page !== pageIndex || drag.mode !== "move") return;
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const dx = x - drag.startX;
    const dy = y - drag.startY;
    setAnnots((m) => ({
      ...m,
      [pageIndex]: (m[pageIndex] || []).map((a) =>
        a.id === drag.id ? { ...a, x: (a.x ?? 0) + dx, y: (a.y ?? 0) + dy } : a
      ),
    }));
    setDrag((d) => d && { ...d, startX: x, startY: y });
  };
  const moveUp = () => setDrag(null);

  const exportJSON = () => {
    const payload = { annots, version: 1 };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "annotations.json";
    a.click();
  };
  const importJSON = () => {
    const input = document.createElement("input");
    input.type = "file"; input.accept = "application/json";
    input.onchange = async () => {
      const f = input.files?.[0];
      if (!f) return;
      const text = await f.text();
      try {
        const data = JSON.parse(text);
        if (data && data.annots) setAnnots(data.annots);
      } catch (e) { alert("Invalid JSON"); }
    };
    input.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    

        {/* Controls */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <button
            onClick={goPrev}
            className="flex items-center px-6 py-3 bg-white/80 backdrop-blur-sm border border-white/20 rounded-xl shadow-lg hover:shadow-xl hover:bg-white transition-all duration-200 text-gray-700 font-medium"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Previous
          </button>
          
          <div className="flex items-center px-6 py-3 bg-white/80 backdrop-blur-sm border border-white/20 rounded-xl shadow-lg">
            <span className="text-sm font-medium text-gray-600">
              Page {pages.length > 0 ? Math.floor((flipRef.current?.pageFlip?.()?.getCurrentPageIndex?.() || 0) + 1) : 0} of {pages.length}
            </span>
          </div>
          
          <button
            onClick={goNext}
            className="flex items-center px-6 py-3 bg-white/80 backdrop-blur-sm border border-white/20 rounded-xl shadow-lg hover:shadow-xl hover:bg-white transition-all duration-200 text-gray-700 font-medium"
          >
            Next
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Main Viewer Container */}
        <div className="relative">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-indigo-600/5 rounded-3xl"></div>
          
          <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/30 p-8">
            {err && (
              <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6 text-center">
                <svg className="w-6 h-6 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {err}
              </div>
            )}
            
            {loading && (
              <div className="flex flex-col items-center justify-center py-16">
                <div className="relative mb-4">
                  <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200"></div>
                  <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent absolute top-0 left-0"></div>
                </div>
                <p className="text-lg font-medium text-gray-600">Rendering pages...</p>
                <p className="text-sm text-gray-500 mt-2">Please wait while we prepare your catalog</p>
              </div>
            )}
            
            {!loading && !pages.length && (
              <div className="text-center py-16">
                <div className="bg-gray-100 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No PDF loaded</h3>
                <p className="text-gray-600">Please select a PDF file to view</p>
              </div>
            )}
            
            {!HTMLFlipBook && pages.length > 0 && (
              <div className="text-center py-16">
                <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 rounded-xl p-6">
                  <svg className="w-8 h-8 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  <p className="font-medium">Flipbook not available</p>
                  <p className="text-sm mt-1">Please ensure this is running in a client environment</p>
                </div>
              </div>
            )}

            {hasBook && (
              <div className="flex justify-center">
                <HTMLFlipBook
                  ref={flipRef}
                  width={520}
                  height={720}
                  size="stretch"
                  minWidth={300}
                  maxWidth={1100}
                  minHeight={400}
                  maxHeight={900}
                  usePortrait
                  showCover={showCover}
                  mobileScrollSupport
                  maxShadowOpacity={0.3}
                  style={{ 
                    margin: "0 auto", 
                    background: "transparent",
                    filter: "drop-shadow(0 25px 50px rgba(0, 0, 0, 0.15))"
                  }}
                >
                  {pages.map((p, i) => (
                    <div 
                      key={i} 
                      className="page" 
                      data-density="hard" 
                      style={{ 
                        position: "relative", 
                        width: "100%", 
                        height: "100%",
                        background: "linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)",
                        border: "1px solid rgba(0, 0, 0, 0.1)",
                        borderRadius: "8px",
                        overflow: "hidden",
                        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"
                      }}
                    >
                      {/* Page border decoration */}
                      <div style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        border: "2px solid #e5e7eb",
                        borderRadius: "6px",
                        pointerEvents: "none",
                        zIndex: 1
                      }} />
                      
                      {/* Page number indicator */}
                      <div style={{
                        position: "absolute",
                        top: "12px",
                        right: "12px",
                        background: "rgba(0, 0, 0, 0.7)",
                        color: "white",
                        padding: "4px 8px",
                        borderRadius: "12px",
                        fontSize: "12px",
                        fontWeight: "600",
                        zIndex: 2,
                        pointerEvents: "none"
                      }}>
                        {i + 1}
                      </div>

                      {/* Page image */}
                      <img
                        src={p.src}
                        alt={`Page ${i + 1}`}
                        style={{ 
                          width: "100%", 
                          height: "100%", 
                          objectFit: "contain", 
                          background: "#fff",
                          borderRadius: "6px",
                          position: "relative",
                          zIndex: 0
                        }}
                        draggable={false}
                      />

                      {/* Overlay (SVG scales with page) */}
                      <svg
                        viewBox={`0 0 ${p.w} ${p.h}`}
                        preserveAspectRatio="xMidYMid meet"
                        style={{ 
                          position: "absolute", 
                          inset: 0, 
                          width: "100%", 
                          height: "100%", 
                          pointerEvents: "auto",
                          zIndex: 3
                        }}
                        onMouseDown={(e) => onDown(e, i, p.w, p.h)}
                        onMouseMove={(e) => { onMove(e, i, p.w, p.h); moveMove(i, e); }}
                        onMouseUp={(e) => { onUp(e, i); moveUp(); }}
                      >
                  {(annots[i] || []).map((a) => {
                    if (a.type === "highlight") {
                      return (
                        <rect
                          key={a.id}
                          x={a.x * p.w} y={a.y * p.h}
                          width={a.w * p.w} height={a.h * p.h}
                          fill={a.color || color}
                          opacity={a.opacity ?? opacity}
                          rx={4}
                          onDoubleClick={() => {
                            const t = prompt("Optional comment for this highlight:", a.comment || "");
                            updateAnnot(i, a.id, { comment: t || "" });
                          }}
                        />
                      );
                    }
                    if (a.type === "pen") {
                      const d = a.points.map((pt, idx) => `${idx ? "L" : "M"} ${pt.x * p.w} ${pt.y * p.h}`).join(" ");
                      return (
                        <path
                          key={a.id}
                          d={d}
                          fill="none"
                          stroke={a.color || "#111"}
                          strokeWidth={(a.stroke || 3)}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          opacity={a.opacity ?? 1}
                          onDoubleClick={() => deleteAnnot(i, a.id)}
                        />
                      );
                    }
                    if (a.type === "note") {
                      return (
                        <g key={a.id} transform={`translate(${a.x * p.w}, ${a.y * p.h})`} style={{ cursor: "move" }}
                           onMouseDown={(e) => startMove(i, a.id, e)}>
                          <circle r="10" fill="#2563eb" />
                          <text x="14" y="4" fontSize="14" fill="#1f2937" style={{ userSelect: "none" }}>
                            {a.text?.slice(0, 24) || "Note"}
                          </text>
                          <title>{a.text}</title>
                        </g>
                      );
                    }
                    if (a.type === "link") {
                      return (
                        <a key={a.id} href={a.url || "#"} target="_blank" rel="noreferrer"
                           onContextMenu={(e) => {
                             e.preventDefault();
                             const u = prompt("Set link URL:", a.url || "");
                             if (u !== null) updateAnnot(i, a.id, { url: u.trim() });
                           }}>
                          <rect
                            x={a.x * p.w} y={a.y * p.h}
                            width={a.w * p.w} height={a.h * p.h}
                            fill="rgba(37,99,235,0.18)" stroke="#2563eb" strokeDasharray="4 3"
                          />
                        </a>
                      );
                    }
                    if (a.type === "embedImage") {
                      return (
                        <image
                          key={a.id}
                          href={a.dataUrl}
                          x={a.x * p.w} y={a.y * p.h}
                          width={a.w * p.w} height={a.h * p.h}
                          style={{ cursor: "move" }}
                          onMouseDown={(e) => startMove(i, a.id, e)}
                          onDoubleClick={() => deleteAnnot(i, a.id)}
                        />
                      );
                    }
                    if (a.type === "embedVideo") {
                      
                      const x = a.x * p.w, y = a.y * p.h, w = a.w * p.w, h = a.h * p.h;
                      return (
                        <foreignObject key={a.id} x={x} y={y} width={w} height={h}
                          requiredExtensions="http://www.w3.org/1999/xhtml"
                          onDoubleClick={() => deleteAnnot(i, a.id)}>
                          <div xmlns="http://www.w3.org/1999/xhtml" style={{ width: "100%", height: "100%", background: "#000" }}>
                            {/* If YouTube, embed iframe; else try <video> */}
                            {/youtube\.com|youtu\.be/.test(a.srcUrl) ? (
                              <iframe src={toYouTubeEmbed(a.srcUrl)} style={{ width: "100%", height: "100%", border: 0 }} allow="autoplay; fullscreen" />
                            ) : (
                              <video src={a.srcUrl} style={{ width: "100%", height: "100%" }} controls />
                            )}
                          </div>
                        </foreignObject>
                      );
                    }
                        return null;
                      })}
                      </svg>
                    </div>
                  ))}
                </HTMLFlipBook>
              </div>
            )}
          </div>
        </div>

        {/* Footer Info */}
        {!loading && pages.length > 0 && (
          <div className="mt-8 text-center">
            <div className="inline-flex items-center px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-white/30">
              <svg className="w-4 h-4 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
              <span className="text-sm font-medium text-gray-700">
                {pages.length} pages loaded {pageCount ? `(PDF contains ${pageCount} pages)` : ""}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ===================== SMALL UTILS ===================== */
function ToolButton({ name, tool, setTool, children }) {
  const active = tool === name;
  return (
    <Btn
      onClick={() => setTool(name)}
      style={{ background: active ? "#eef2ff" : "#fff", borderColor: active ? "#c7d2fe" : "#e5e7eb" }}
      title={name}
    >
      {children}
    </Btn>
  );
}
function toYouTubeEmbed(url) {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) {
      return `https://www.youtube.com/embed/${u.pathname.slice(1)}`;
    }
    if (u.hostname.includes("youtube.com")) {
      const id = u.searchParams.get("v");
      if (id) return `https://www.youtube.com/embed/${id}`;
    }
  } catch {}
  return url;
}
function fileToDataURL(file) {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => res(fr.result);
    fr.onerror = rej;
    fr.readAsDataURL(file);
  });
}
