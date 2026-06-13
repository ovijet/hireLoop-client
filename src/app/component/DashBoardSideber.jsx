// import type {ComponentType, SVGProps} from "react";

// import {Bars, Bell, Envelope, Gear, House, Magnifier, Person} from "@gravity-ui/icons";
import {Button, Drawer} from "@heroui/react";
import { BiBell, BiEnvelope } from "react-icons/bi";
import { BsHouse, BsPerson } from "react-icons/bs";
import { GiBarStool, GiEarbuds } from "react-icons/gi";
import { SiDbeaver } from "react-icons/si";
import { SlMagnifier } from "react-icons/sl";
import Link from 'next/link'

export function DashBoardSidebar() {
 const navItems = [
  { icon: BsHouse, href: "/dashboard/recruiter", label: "Home" },
  { icon: SlMagnifier, href: "/dashboard/recruiter/jobs", label: "Jobs" },
  { icon: BiBell, href: "/dashboard/recruiter/jobs/new", label: "Create A jobs" },
  { icon: BiBell, href: "/dashboard/recruiter/company", label: "Company Profile" },
  { icon: BiEnvelope, href: "/messages", label: "Messages" },
  { icon: BsPerson, href: "/profile", label: "Profile" },
  { icon: GiEarbuds, href: "/settings", label: "Settings" },
];

  const NavContent=<nav className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href || "#"}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white transition-colors hover:bg-default "
                    type="button hover:text-black"
                  >
                    <item.icon className="size-5 text-muted" />
                    {item.label}
                  </Link>
                ))}
              </nav>

  return (
    <>
    <aside className="hidden w-64 shrink-0 border-r border-default p-4 lg:block">
        {NavContent}
    </aside>
    <Drawer>
      <Button className='lg:hidden' variant="secondary">
        <SiDbeaver/>
        Sidebar
      </Button>
      <Drawer.Backdrop>
        <Drawer.Content placement="left">
          <Drawer.Dialog>
            <Drawer.CloseTrigger />
            <Drawer.Header>
              <Drawer.Heading>Navigation</Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body>
              {NavContent}
            </Drawer.Body>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </Drawer>
       </>
  );
}