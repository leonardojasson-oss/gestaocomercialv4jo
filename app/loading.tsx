import { RefreshCw } from 'lucide-react'

export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="text-center">
        <RefreshCw className="w-12 h-12 animate-spin mx-auto mb-4 text-gray-400" />
        <p className="text-gray-500 text-lg">Carregando...</p>
      </div>
    </div>
  )
}
