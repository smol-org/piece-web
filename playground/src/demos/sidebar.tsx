import { useState } from 'react'
import { DashboardIcon, FolderIcon, ServerStackIcon, SettingsIcon, UserGroupIcon } from '@/icons'
import { Chip } from '@/components/chip'
import { Sidebar, SidebarGroup, SidebarItem, SidebarSection } from '@/components/sidebar'
import { boolProp, defineDemo } from '../lib/demo'

const items = [
  { href: '#overview', label: 'Overview', icon: DashboardIcon },
  { href: '#servers', label: 'Servers', icon: ServerStackIcon, count: 3 },
  { href: '#users', label: 'Users', icon: UserGroupIcon },
]

export const sidebarDemo = defineDemo({
  component: 'Sidebar',
  description: "An app's main navigation down the left edge, in sections. Items are links, so they work with the app's router. It can narrow to a rail of icons.",
  hook: 'useLink',
  props: {
    isCollapsed: boolProp(),
    footer: boolProp(false, { initial: true, type: 'ReactNode', code: (on) => (on ? 'footer={<Account />}' : null) }),
  },
  code: (values) =>
    `<Sidebar aria-label="Main" header={<Logo />}${values.isCollapsed ? ' isCollapsed' : ''}${values.footer ? ' footer={<Account />}' : ''}>\n  <SidebarSection title="Manage">\n    <SidebarItem href="/servers" icon={ServerStackIcon} isActive>\n      Servers\n    </SidebarItem>\n    <SidebarGroup title="Files" icon={FolderIcon}>\n      <SidebarItem href="/files/backups">Backups</SidebarItem>\n    </SidebarGroup>\n  </SidebarSection>\n</Sidebar>`,
  Preview: function SidebarPreview({ values }) {
    const [active, setActive] = useState('#overview')
    return (
      <div className="h-120 overflow-hidden rounded-xl border border-border">
        <Sidebar
          aria-label="Example"
          isCollapsed={values.isCollapsed}
          header={<span className="text-sm font-semibold">{values.isCollapsed ? 'A' : 'App name'}</span>}
          footer={values.footer ? <span className="px-3 text-xs text-foreground/50">{values.isCollapsed ? 'Me' : 'Signed in as admin'}</span> : undefined}
        >
          <SidebarSection title="Manage">
            {items.map((item) => (
              <SidebarItem
                key={item.href}
                href={item.href}
                isActive={active === item.href}
                onPress={() => setActive(item.href)}
                icon={item.icon}
                endContent={
                  item.count ? (
                    <Chip size="sm" variant="faded">
                      {item.count}
                    </Chip>
                  ) : undefined
                }
              >
                {item.label}
              </SidebarItem>
            ))}
            <SidebarGroup title="Files" icon={FolderIcon} isActive={active.startsWith('#files')} defaultExpanded>
              {['Backups', 'Uploads'].map((name) => (
                <SidebarItem key={name} href={`#files-${name}`} isActive={active === `#files-${name}`} onPress={() => setActive(`#files-${name}`)}>
                  {name}
                </SidebarItem>
              ))}
            </SidebarGroup>
          </SidebarSection>
          <SidebarSection title="System">
            <SidebarItem href="#settings" isActive={active === '#settings'} onPress={() => setActive('#settings')} icon={SettingsIcon}>
              Settings
            </SidebarItem>
            <SidebarItem href="#disabled" isDisabled icon={SettingsIcon}>
              Disabled
            </SidebarItem>
          </SidebarSection>
        </Sidebar>
      </div>
    )
  },
})
