/* eslint-disable simple-import-sort/imports */
import { AirVent, Heater, Refrigerator, WashingMachine } from 'lucide-react'
import { Link, Outlet } from 'react-router-dom'

import { ThemeToggle } from '@/components/theme/theme-toggle'

import { LinkBar } from './components/linkBar'
import { Button } from "@/components/ui/button";

export function HomeLayout() {
  return (
    <div className="relative">
      <div className="fixed z-10 flex w-full flex-col gap-4 bg-background">
        <div className="mt-4 flex justify-between px-8">
          <div className="flex items-center gap-3">
            <div className="flex gap-1">
              <div className="flex flex-col gap-1">
                <AirVent className="h-5 w-5" />
                <Heater className="h-5 w-5" />
              </div>
              <div className="flex flex-col gap-1">
                <Refrigerator className="h-5 w-5" />
                <WashingMachine className="h-5 w-5" />
              </div>
            </div>

            <div className="text-5xl font-semibold antialiased">Servibrass</div>
          </div>

          <div className="flex justify-center gap-4">
            <Button className='hidden lg:flex md:flex' variant={"outline"} asChild>
              <Link to="">Cart</Link>
            </Button>
            <ThemeToggle />
          </div>
        </div>

        <LinkBar />
      </div>

      <div>
        <Outlet />
      </div>
    </div>
  )
}
