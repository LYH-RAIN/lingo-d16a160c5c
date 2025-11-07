import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-4 text-center text-xs text-baidu-gray bg-white">
      <div className="space-x-4 mb-2">
        <a href="#" className="hover:underline">把百度设为主页</a>
        <a href="#" className="hover:underline">关于百度</a>
        <a href="#" className="hover:underline">About Baidu</a>
      </div>
      <div>
        ©2023 Baidu 使用百度前必读 意见反馈 京ICP证030173号
      </div>
    </footer>
  );
};

export default Footer;