import { Button } from 'antd'
import { useNavigate } from 'react-router-dom'

export default function HomePage() {
  const navigate = useNavigate()
  return (
    <div style={{ textAlign: 'center', marginTop: 100 }}>
      <h1>Welcome to PixText</h1>
      <Button type="primary" size="large" onClick={() => navigate('/extract')}>
        Go to File Extraction
      </Button>
    </div>
  )
}