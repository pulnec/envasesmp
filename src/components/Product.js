import React from 'react'

export const Product = ({ data }) => {
  return (
    <div className="max-w-xs bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <img className="rounded-t-lg" src={`./productos/${data.img}`} alt="" />
    <div className="p-5">
        <h5 className="mb-2 text-xl font-bold tracking-tight text-gray-900 dark:text-white">{data.title.toUpperCase()}</h5>
    </div>
</div>
  )
}
