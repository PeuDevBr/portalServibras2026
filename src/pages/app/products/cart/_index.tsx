import { Label } from '@radix-ui/react-dropdown-menu'
import { Search } from 'lucide-react'
import { Helmet } from 'react-helmet-async'
import { NavLink } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { HomeLayout } from '@/pages/_layouts/headerLayout'

export function Cart() {
  return (
    <>
      <Helmet title="Cart" />
      <HomeLayout />

      <div className="pt-32">
        <Card className="mb-4 flex h-14 items-center justify-between bg-background px-4 hover:bg-accent hover:text-accent-foreground">
          <div className="flex items-center gap-8">
            <Button variant="ghost" size={'sm'} asChild>
              <NavLink to={`/product/$`}>
                <Search className="h-4 w-4 hover:scale-150 hover:transition-all" />
              </NavLink>
            </Button>
            <span className="font-bold">W10446925</span>
          </div>
          <Label className="">PLACA POTENCIA LAPLACE 220V</Label>
          <div className="flex gap-2">
            <Label className="">-</Label>
            <Label className="">02</Label>
            <Label className="">+</Label>
          </div>
          <Label className="">X</Label>
        </Card>
      </div>
    </>
  )
}
