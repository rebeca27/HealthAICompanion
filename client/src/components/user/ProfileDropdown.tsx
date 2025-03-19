import { useState, useRef, useEffect } from "react";
import { useUser } from "@/context/UserContext";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

export default function ProfileDropdown() {
  const { user } = useUser();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  if (!user) return null;

  return (
    <div className="relative" ref={dropdownRef}>
      <Button 
        variant="ghost" 
        className="flex items-center px-0 py-1 focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Avatar className="h-8 w-8 border-2 border-primary">
          <AvatarImage src={user.profileImage} alt={user.displayName} />
          <AvatarFallback>{user.displayName.charAt(0)}</AvatarFallback>
        </Avatar>
        <span className="hidden md:block ml-2 font-medium">{user.displayName}</span>
        <ChevronDown className="ml-1 h-5 w-5 text-neutral-dark" />
      </Button>
      
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
          <a href="#" className="block px-4 py-2 text-sm text-neutral-darkest hover:bg-neutral-lightest">Your Profile</a>
          <a href="#" className="block px-4 py-2 text-sm text-neutral-darkest hover:bg-neutral-lightest">Health Records</a>
          <a href="#" className="block px-4 py-2 text-sm text-neutral-darkest hover:bg-neutral-lightest">Settings</a>
          <div className="border-t border-gray-200"></div>
          <a href="#" className="block px-4 py-2 text-sm text-red-600 hover:bg-neutral-lightest">Sign out</a>
        </div>
      )}
    </div>
  );
}
