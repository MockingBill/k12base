import Layout from './components/Layout'
import DashboardProvince from './views/DashboardProvince'
import DashboardSchool from './views/DashboardSchool'
import DashboardTeacher from './views/DashboardTeacher'

export default function App() {
  return (
    <Layout>
      {(role) => {
        switch (role) {
          case 'province':
            return <DashboardProvince />
          case 'school':
            return <DashboardSchool />
          case 'teacher':
            return <DashboardTeacher />
          default:
            return <DashboardProvince />
        }
      }}
    </Layout>
  )
}
