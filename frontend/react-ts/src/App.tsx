import GuestRoute from "@/components/GuestRoute"
import Layout from "@/components/Layout"
import ProtectedRoute from "@/components/ProtectedRoute"
import LoginPage from "@/pages/auth/LoginPage"
import RegisterPage from "@/pages/auth/RegisterPage"
import NotFoundPage from "@/pages/NotFoundPage"
import TaskDetailPage from "@/pages/Task/TaskDetailPage"
import TaskFormPage from "@/pages/Task/TaskFormPage"
import TaskListPage from "@/pages/Task/TaskListPage"
import { Route, Routes } from "react-router"

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* bebas dibuka */}
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        {/* nanti harus login */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<TaskListPage />} />
          <Route path="/tasks/new" element={<TaskFormPage />} />
          <Route path="/tasks/:id/edit" element={<TaskFormPage />} />
          <Route path="/tasks/:id" element={<TaskDetailPage />} />
        </Route>

        {/* alamat tidak dikenal */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
