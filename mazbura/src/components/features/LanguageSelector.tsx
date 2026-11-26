import React, { useState } from 'react';
import { Select } from '../ui/Select';
import { cn } from '@/lib/utils';

interface Language {
  code: string;
  name: string;
  nativeName: string;
}

const LANGUAGES: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'de', name: 'German', nativeName: 'Deutsch' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский' },
  { code: 'zh', name: 'Chinese', nativeName: '中文' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語' },
  { code: 'ko', name: 'Korean', nativeName: '한국어' },
];

interface LanguageSelectorProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string;
  onChange?: (languageCode: string) => void;
  label?: string;
  showNativeName?: boolean;
}

const LanguageSelector = React.forwardRef<HTMLDivElement, LanguageSelectorProps>(
  (
    {
      className,
      value,
      onChange,
      label = 'Language',
      showNativeName = true,
      ...props
    },
    ref
  ) => {
    const [selectedLanguage, setSelectedLanguage] = useState<string>(
      value || 'en'
    );

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      const newValue = e.target.value;
      setSelectedLanguage(newValue);
      onChange?.(newValue);
    };

    const options = LANGUAGES.map((lang) => ({
      value: lang.code,
      label: showNativeName
        ? `${lang.name} (${lang.nativeName})`
        : lang.name,
    }));

    return (
      <div ref={ref} className={cn('flex flex-col gap-2', className)} {...props}>
        <Select
          label={label}
          options={options}
          value={selectedLanguage}
          onChange={handleChange}
        />
      </div>
    );
  }
);

LanguageSelector.displayName = 'LanguageSelector';

export { LanguageSelector, LANGUAGES };
export type { LanguageSelectorProps, Language };
