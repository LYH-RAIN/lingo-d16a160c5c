import React, { useState } from 'react';
import BaiduLogo from './components/BaiduLogo';
import SearchBox from './components/SearchBox';
import Footer from './components/Footer';

function App() {
  const [searchText, setSearchText] = useState('');

  const handleSearch = (text: string) => {
    // 模拟搜索功能
    alert(`搜索: ${text}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-baidu-lightBlue">
      {/* 头部导航 */}
      <header className="flex justify-between items-center p-4 text-sm text-baidu-darkGray">
        <div className="flex space-x-4">
          <a href="#" className="hover:underline">新闻</a>
          <a href="#" className="hover:underline">hao123</a>
          <a href="#" className="hover:underline">地图</a>
          <a href="#" className="hover:underline">视频</a>
          <a href="#" className="hover:underline">贴吧</a>
        </div>
        <div className="flex space-x-4">
          <a href="#" className="hover:underline">登录</a>
          <a href="#" className="hover:underline">设置</a>
        </div>
      </header>

      {/* 主体内容 */}
      <main className="flex-grow flex flex-col items-center justify-center px-4">
        <div className="mb-8">
          <BaiduLogo />
        </div>
        <div className="w-full max-w-xl">
          <SearchBox 
            onSearch={handleSearch} 
            searchText={searchText}
            setSearchText={setSearchText}
          />
        </div>
        <div className="mt-8 flex space-x-4">
          <button 
            className="px-6 py-2 bg-gray-100 hover:bg-gray-200 rounded border border-gray-300 text-sm"
            onClick={() => handleSearch(searchText)}
          >
            百度一下
          </button>
          <button className="px-6 py-2 bg-gray-100 hover:bg-gray-200 rounded border border-gray-300 text-sm">
            我很百科
          </button>
        </div>
      </main>

      {/* 底部 */}
      <Footer />
    </div>
  );
}

export default App;