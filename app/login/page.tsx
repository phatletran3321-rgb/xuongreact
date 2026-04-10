"use client"
import { useState } from "react";
import Link from 'next/link';
export default function Login() {
  const usersArray = [
    { username: "admin", password: "123" },
    { username: "phat", password: "456" },
    { username: "thuan", password: "abc" }
  ];

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const update = (e: React.FormEvent) => {
    e.preventDefault();
        const isExist = usersArray.find(
      (user) => user.username === username && user.password === password
    );

    if (isExist) {
      console.log("Đăng nhập thành công! Thông tin:", isExist);
      alert("Đăng nhập thành công!");
    } else {
      console.log("Sai tài khoản hoặc mật khẩu:", username, password);
      alert("Sai tài khoản hoặc mật khẩu!");
    }
  };
  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <h2>Đăng nhập</h2>
          <p>Trải nghiệm mua sắm cùng hệ thống</p>
        </div>
        <form onSubmit={update} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Tên đăng nhập / Email</label>
            <input 
              type="text" 
              id="username" 
              name="username" 
              value={username} 
              onChange={(e)=>setUsername(e.target.value)} 
              placeholder="Nhập tài khoản" 
              required  
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Mật khẩu</label>
            <input 
              type="password" 
              name="password" 
              id="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="Nhập mật khẩu" 
              required 
            />
          </div>
          <div className="form-options">
            <label className="remember-me">
              <input type="checkbox" /> Ghi nhớ đăng nhập
            </label>
            <a href="#" className="forgot-password">Quên mật khẩu?</a>
          </div>
          <button type="submit" className="btn-login">Vào hệ thống</button>
        </form>
        <div className="login-footer">
          Chưa có tài khoản? <Link href="/register">Đăng ký ngay</Link>
        </div>
      </div>
    </div>
  );
}