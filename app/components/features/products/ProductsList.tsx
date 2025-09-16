import { ChevronRight } from "lucide-react"
import Link from "next/link"

export default function ProductsList(){
    const items = [
        {href: "/", label: "home"},
        {href: "about", label: "about"},
        {href: "service", label: "service"},
    ]
    return (
        <nav className="flex items-center space-x-2 text-sm text-gray-600">
      {items.map((item, index) => (
        <div key={index} className="flex items-center">
          {item.href ? (
            <Link
              href={item.href}
              className="hover:text-blue-600 transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-gray-800">{item.label}</span>
          )}
          {index < items.length - 1 && (
            <ChevronRight className="mx-2 h-4 w-4 text-gray-400" />
          )}
        </div>
      ))}
    </nav>
    )
}