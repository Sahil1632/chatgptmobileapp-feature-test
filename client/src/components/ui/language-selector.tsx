import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Languages, Check } from "lucide-react";

const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "hi", name: "Hindi" },
  { code: "gu", name: "Gujarati" },
  { code: "ta", name: "Tamil" },
  { code: "te", name: "Telugu" },
  { code: "ml", name: "Malayalam" },
  { code: "bn", name: "Bengali" },
  { code: "or", name: "Odia" },
  { code: "auto", name: "Auto-detect" },
];

interface LanguageSelectorProps {
  selectedLanguage: string;
  onLanguageChange: (language: string) => void;
}

export function LanguageSelector({ selectedLanguage, onLanguageChange }: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleLanguageSelect = (languageCode: string) => {
    onLanguageChange(languageCode);
    setIsOpen(false);
    
    // Store in localStorage for session persistence
    localStorage.setItem("selectedLanguage", languageCode);
  };

  return (
    <div className="relative">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 bg-secondary text-secondary-foreground rounded-full hover:bg-accent hover:text-accent-foreground transition-colors"
        data-testid="button-language-toggle"
      >
        <Languages className="w-5 h-5" />
      </Button>
      
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
            data-testid="language-dropdown-backdrop"
          />
          
          {/* Dropdown */}
          <div className="absolute right-0 top-12 bg-white border border-border rounded-lg shadow-lg w-48 z-50 slide-down" data-testid="language-dropdown">
            <div className="p-2">
              <div className="text-sm font-medium text-muted-foreground px-3 py-2">
                Select Language
              </div>
              <div className="space-y-1">
                {LANGUAGES.map((language) => (
                  <button
                    key={language.code}
                    onClick={() => handleLanguageSelect(language.code)}
                    className="w-full text-left px-3 py-2 rounded hover:bg-secondary transition-colors flex items-center"
                    data-testid={`language-option-${language.code}`}
                  >
                    <Check 
                      className={`w-4 h-4 text-primary mr-2 ${
                        selectedLanguage === language.code ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                    {language.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
