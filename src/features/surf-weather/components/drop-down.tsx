

import { Moon, MoreVertical, Star, Sun } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "../../../components/ui/dropdown-menu"
import { useTheme } from "../hooks/use-theme"
import ButtonRoundedMenu from "./ButtonRoundedMenu"

type DropdownProps = {
  selectedCity: any;
  isFavorite: (cityId: string) => boolean;
  toggleFavorite: (city: any) => void;
};
export function Dropdown({ selectedCity, isFavorite, toggleFavorite }: DropdownProps) {
    const { theme, toggleTheme} = useTheme()
  return (
    <DropdownMenu >
      <DropdownMenuTrigger render={<ButtonRoundedMenu onClick={()=>{}}><MoreVertical/></ButtonRoundedMenu>} />
      <DropdownMenuContent className="w-40" align="start">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Theme</DropdownMenuLabel>
          <DropdownMenuItem onClick={()=>toggleTheme('dark')} className={`${theme == 'dark' && 'dark:bg-accent'}`}>
            Dark
            <DropdownMenuShortcut><Moon/></DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={()=>toggleTheme('light')} className={`${theme == 'light' && 'bg-accent'}`}>
            Light
            <DropdownMenuShortcut><Sun/></DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem  onClick={() => toggleFavorite(selectedCity)}
                  aria-label={
                    isFavorite(selectedCity.id)
                      ? `Remove ${selectedCity.name} from favorites`
                      : `Add ${selectedCity.name} to favorites`
                  } className={`${theme == 'light' && 'bg-accent'}`}>
            {isFavorite(selectedCity.id) ? 'Remove from favorites' : 'Add to favorites'}
            <DropdownMenuShortcut><Star className={isFavorite(selectedCity.id) ? 'fill-current text-amber-500' : 'none'} /></DropdownMenuShortcut>
          </DropdownMenuItem>
          
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
