"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(()=>{
if(typeof window !== 'undefined'){
    if(localStorage.getItem('token') || localStorage.getItem('user')){
      router.push('/');
      setTimeout(()=>{
        setIsLoading(false)
      }, 3000)
    }else{
      setTimeout(()=>{
        setIsLoading(false)
      }, 3000)
    }
  }
  },[router])

  const validate = () => {
    const errs = {};
    if (!name) errs.name = "Name is required.";
    if (!email) errs.email = "Email is required.";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) errs.email = "Invalid email format.";
    if (!password) errs.password = "Password is required.";
    if (!confirmPassword) errs.confirmPassword = "Please confirm your password.";
    if (password && confirmPassword && password !== confirmPassword) errs.confirmPassword = "Passwords do not match.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      console.log(name, email, password, confirmPassword);
      
      try {
        const response = await fetch("https://camp-coding.site/coatech/user/user/signup.php", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            password,
            confirmPassword,
          }),
        });
  
        const data = await response.json(); // Parse the JSON response
  
        if (response.ok) {
          Swal.fire({
            title: 'Success',
            text: data?.message || 'Sign up successful!',
            icon: 'success',
            confirmButtonText: 'OK',
            confirmButtonColor: '#000000',
          }).then((result)=>{
            if(result.isConfirmed){
              router.push('/login');
            }
          })
        } else {
          Swal.fire({
            title: 'Error',
            text: data?.message || 'Something went wrong!',
            icon: 'error',
            confirmButtonText: 'OK',
            confirmButtonColor: '#000000',
          });
        }
      } catch (error) {
        Swal.fire({
          title: 'Network Error',
          text: error.message || 'Could not connect to the server.',
          icon: 'error',
          confirmButtonText: 'OK',
          confirmButtonColor: '#000000',
        });
      }
    }
  };
  

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-red-50 via-pink-50 to-orange-50">
        <div className="flex flex-col items-center gap-6">
          <svg className="animate-spin h-16 w-16 text-red-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
          </svg>
          <div className="text-xl font-semibold text-red-500">Loading Signup...</div>
          <div className="text-gray-500">Please wait while we check your session.</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 via-pink-50 to-orange-50 px-4 py-8">
      <div className="w-full max-w-4xl bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
        {/* Left: Image/Illustration */}
        <div className="hidden md:flex flex-col items-center justify-center bg-gradient-to-br from-red-100 via-pink-100 to-orange-100 p-8">
          <Image src="https://api.coatechcoatings.com/wp-content/uploads/2025/01/11.png" alt="Logo" width={180} height={180} className="object-contain mb-6" />
          <h2 className="text-2xl font-bold text-red-600 mb-2 text-center">Join Coatech</h2>
          <p className="text-gray-600 text-center">Create your account to access premium features and stay updated with the latest innovations.</p>
        </div>
        {/* Right: Form */}
        <div className="flex flex-col justify-center p-8 sm:p-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">Create Account</h2>
          <p className="text-center text-gray-600 mb-8">Sign up to get started</p>
          {/* Image Upload and Preview */}
          {/* <div className="flex flex-col items-center mb-6">
            <label htmlFor="image-upload" className="block text-sm font-semibold text-gray-700 mb-2">Profile Image</label>
            <div className="w-24 h-24 rounded-full bg-gray-100 border-2 border-gray-200 flex items-center justify-center overflow-hidden mb-2">
              {imagePreview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={imagePreview} alt="Preview" className="object-cover w-full h-full" />
              ) : (
                <span className="text-gray-400 text-3xl">+</span>
              )}
            </div>
            <input
              id="image-upload"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="block w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-50 file:text-red-700 hover:file:bg-red-100"
            />
            {imagePreview && (
              <button
                type="button"
                onClick={() => { setImageFile(null); setImagePreview(null); document.getElementById('image-upload').value = ''; }}
                className="mt-2 px-4 py-1 border border-red-400 text-red-500 rounded-full text-sm font-medium hover:bg-red-50 transition-colors duration-200"
              >
                Reset Image
              </button>
            )}
          </div> */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
              <input
                id="name"
                type="text"
                className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 bg-white/80 text-gray-900 transition-all duration-200 ${errors.name ? 'border-red-400' : 'border-gray-200 hover:border-red-200'}`}
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Enter your full name"
              />
              {errors.name && <p className="text-red-500 text-sm mt-2 flex items-center"><span className="mr-1">⚠</span>{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 bg-white/80 text-gray-900 transition-all duration-200 ${errors.email ? 'border-red-400' : 'border-gray-200 hover:border-red-200'}`}
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email"
              />
              {errors.email && <p className="text-red-500 text-sm mt-2 flex items-center"><span className="mr-1">⚠</span>{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 bg-white/80 text-gray-900 transition-all duration-200 ${errors.password ? 'border-red-400' : 'border-gray-200 hover:border-red-200'}`}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Create a password"
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-red-500 hover:text-red-600 focus:outline-none font-medium transition-colors duration-200"
                  onClick={() => setShowPassword(v => !v)}
                  tabIndex={-1}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-sm mt-2 flex items-center"><span className="mr-1">⚠</span>{errors.password}</p>}
            </div>
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password</label>
              <input
                id="confirmPassword"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 bg-white/80 text-gray-900 transition-all duration-200 ${errors.confirmPassword ? 'border-red-400' : 'border-gray-200 hover:border-red-200'}`}
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
              />
              {errors.confirmPassword && <p className="text-red-500 text-sm mt-2 flex items-center"><span className="mr-1">⚠</span>{errors.confirmPassword}</p>}
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold rounded-xl shadow-lg transition-all duration-200 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2"
            >
              Create Account
            </button>
          </form>
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-center text-sm text-gray-500">
              Already have an account?
              <a href="/login" className="text-red-500 hover:text-red-600 font-medium ml-1 transition-colors duration-200">
                Sign in
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
