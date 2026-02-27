'use client'

import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { useStore } from '@/store'

export default function UploadPanel() {
  const processJsonFile = useStore((state) => state.processJsonFile)
  const isLoading = useStore((state) => state.isLoading)
  const error = useStore((state) => state.error)

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0]
      if (file) {
        await processJsonFile(file)
      }
    },
    [processJsonFile]
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/json': ['.json'],
    },
    maxFiles: 1,
    disabled: isLoading,
  })

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-card p-12 text-center cursor-pointer
          transition-all duration-200
          ${isDragActive 
            ? 'border-primary-500 bg-primary-50' 
            : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'
          }
          ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center gap-4">
          <svg
            className={`w-16 h-16 ${isDragActive ? 'text-primary-500' : 'text-gray-400'}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </svg>
          {isLoading ? (
            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
              <p className="text-gray-600">Processing JSON...</p>
            </div>
          ) : isDragActive ? (
            <p className="text-lg font-medium text-primary-600">Drop the JSON file here...</p>
          ) : (
            <>
              <p className="text-lg font-medium text-gray-700">
                Drag & drop a JSON file here
              </p>
              <p className="text-sm text-gray-500">or click to select a file</p>
              <p className="text-xs text-gray-400 mt-2">Only .json files are accepted</p>
            </>
          )}
        </div>
      </div>
      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-card text-red-700 text-sm">
          {error}
        </div>
      )}
    </div>
  )
}
