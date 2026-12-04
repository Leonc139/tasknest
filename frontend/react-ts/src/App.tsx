import Layout from "@/components/Layout"
import NotFoundPage from "@/pages/NotFoundPage"
import TaskDetailPage from "@/pages/TaskDetailPage"
import TaskListPage from "@/pages/TaskListPage"
import { Route, Routes } from "react-router"

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<TaskListPage />} />
        <Route path="/tasks/:id" element={<TaskDetailPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
