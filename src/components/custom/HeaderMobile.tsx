import { AlignJustify } from 'lucide-react'
import React from 'react'

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTrigger } from '@/components/ui/sheet'
import ThemeToggle from './ThemeToggle'

const HeaderMobile = () => {
  return (
    <div className="container py-2 px-2 flex justify-between items-center md:hidden">
      <div className="logo">LOGO</div>

      <div className="flex items-center gap-2">
        <ThemeToggle size="sm" />
        <Sheet>
        <SheetTrigger>
          <AlignJustify />
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetDescription>
              This action cannot be undone. This will permanently delete your account and remove your data from our
              servers.
            </SheetDescription>
          </SheetHeader>
        </SheetContent>
        </Sheet>
      </div>
    </div>
  )
}

export default HeaderMobile
