import { useEffect } from 'react'
import { io } from 'socket.io-client'
import { useDispatch } from 'react-redux'
import { addExtraction } from '../features/extraction/extractionSlice'

export const useSocket = () => {
  const dispatch = useDispatch()

  useEffect(() => {
     const socket = io('http://localhost:3001', {
      transports: ['websocket'], 
    })

    socket.on('connect', () => console.log('Connected to socket server'))
    socket.on('ocrCompleted', (data) => {
      dispatch(addExtraction(data))
    })

    return () => {
      socket.disconnect()
    }
  }, [dispatch])
}