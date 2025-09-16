"use client"
import { Button } from "@/components/ui/button"
import { ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown } from "lucide-react"

export type Product = {
    id: string
    title: string
    price: number

    // status: "pending" | "processing" | "success" | "failed"
    // email: string
}

export const columns: ColumnDef<Product>[] = [
    {
        accessorKey: "id",
        header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          ID
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    },
    {
        accessorKey: "title",
        header: "Title",
    },
    {
        accessorKey: "price",
        header: "Price",
    },
  
]


// {
//     "id": 4,
//     "title": "Classic Grey Hooded Sweatshirt",
//     "slug": "classic-grey-hooded-sweatshirt",
//     "price": 90,
//     "description": "Elevate your casual wear with our Classic Grey Hooded Sweatshirt. Made from a soft cotton blend, this hoodie features a front kangaroo pocket, an adjustable drawstring hood, and ribbed cuffs for a snug fit. Perfect for those chilly evenings or lazy weekends, it pairs effortlessly with your favorite jeans or joggers.",
//     "category": {
//         "id": 1,
//         "name": "Clothes",
//         "slug": "clothes",
//         "image": "https://i.imgur.com/QkIa5tT.jpeg",
//         "creationAt": "2025-09-15T18:40:31.000Z",
//         "updatedAt": "2025-09-15T18:40:31.000Z"
//     },
//     "images": [
//         "https://i.imgur.com/R2PN9Wq.jpeg",
//         "https://i.imgur.com/IvxMPFr.jpeg",
//         "https://i.imgur.com/7eW9nXP.jpeg"
//     ],
//     "creationAt": "2025-09-15T18:40:31.000Z",
//     "updatedAt": "2025-09-15T18:40:31.000Z"
// }