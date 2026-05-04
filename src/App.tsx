import PasswordGenerator from './components/PasswordGenerator'
import PasswordChecker from './components/PasswordChecker'
import KeywordPassword from './components/KeywordPassword'
import HistoryList from './components/HistoryList'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <header className="text-center pt-8 pb-4">
        <h1 className="text-2xl font-bold text-gray-800">密码生成器</h1>
        <p className="text-sm text-gray-500 mt-1">快速生成高安全性随机密码</p>
      </header>
      <main>
        <PasswordGenerator />
        <PasswordChecker />
        <KeywordPassword />
        <HistoryList />
      </main>
      <footer className="text-center py-6 text-xs text-gray-400">
        所有数据仅存储在本地浏览器，不会上传到服务器
      </footer>
    </div>
  )
}

export default App
