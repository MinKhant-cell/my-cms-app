"use client"
import { columns, Product } from "./columns"
import { DataTable } from "./data-table"
import useProducts from "@/hooks/useProducts"


export default  function DemoPage() {
  const {data} =  useProducts();
  console.log(data)

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data || []} />
    </div>
  )
}