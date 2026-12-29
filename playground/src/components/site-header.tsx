import { GithubIcon, SearchIcon } from '@/icons'
import { Button } from '@/components/button'
import { Chip } from '@/components/chip'
import { Icon } from '@/components/icon'
import { Kbd } from '@/components/kbd'
import packageJson from '../../../package.json'
import { libraryName, repositoryUrl } from '../lib/brand'
import { routeHref } from '../lib/use-hash-route'
import { Logo } from './logo'
import { ThemeToggle } from './theme-toggle'

interface SiteHeaderProps {
  homeSlug: string
  isDark: boolean
  onToggleTheme: () => void
  onSearch: () => void
}

export function SiteHeader({ homeSlug, isDark, onToggleTheme, onSearch }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 h-15 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="flex h-full items-center gap-6 px-6">
        <a href={routeHref(homeSlug)} className="flex items-center gap-2.5 text-[15px] font-semibold tracking-tight">
          <Logo className="size-5" />
          {libraryName}
        </a>
        <Chip size="sm" variant="faded">
          {packageJson.version}
        </Chip>
        <span className="flex-1" />
        <Button
          variant="faded"
          color="default"
          className="w-64 justify-start font-normal text-foreground/50"
          startContent={<Icon icon={SearchIcon} size={16} />}
          endContent={<Kbd keys="secondary-k" className="ml-auto" />}
          onPress={onSearch}
        >
          Search components
        </Button>
        <div className="flex gap-1">
          <Button isIconOnly variant="light" color="default" href={repositoryUrl} target="_blank" rel="noreferrer" aria-label={`${libraryName} on GitHub`}>
            <Icon icon={GithubIcon} size={18} />
          </Button>
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  )
}
