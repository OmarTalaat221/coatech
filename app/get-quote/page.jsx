import { Suspense } from "react";
import { Spin } from "antd";
import GetQuoteClient from "./GetQuoteClient";

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="flex h-60 justify-center items-center">
          <Spin size="large" />
        </div>
      }
    >
      <GetQuoteClient />
    </Suspense>
  );
}
