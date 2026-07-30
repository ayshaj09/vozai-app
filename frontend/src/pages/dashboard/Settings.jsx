import React, { useState } from 'react';
import { PhoneForwarded, Save, Check } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Textarea } from '@/components/ui/textarea.jsx';
import { Button } from '@/components/ui/button.jsx';
import { defaultAiPromptSettings } from '@/lib/dummyData.js';
import { useAuth } from '@/context/AuthContext.jsx';

export default function Settings() {
  const { user, updateUser } = useAuth();
  const [fallbackPhone, setFallbackPhone] = useState(
    user?.fallbackHumanPhone || defaultAiPromptSettings.fallbackHumanPhone
  );
  const [systemPrompt, setSystemPrompt] = useState(
    user?.aiPromptSettings?.systemPrompt || defaultAiPromptSettings.systemPrompt
  );
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateUser({
      fallbackHumanPhone: fallbackPhone,
      aiPromptSettings: { ...user?.aiPromptSettings, systemPrompt },
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-neutral-900">AI Settings &amp; Fallback Routing</h1>
        <p className="text-sm text-muted-foreground">
          Control how VOZ AI talks to customers and when it hands off to a human.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-neutral-700">
              <PhoneForwarded className="h-4 w-4 text-accent" />
              Fallback Phone Number
            </CardTitle>
            <CardDescription>
              Where VOZ AI transfers the call when confidence drops or a customer asks for a manager.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Input
              value={fallbackPhone}
              onChange={(e) => setFallbackPhone(e.target.value)}
              placeholder="+1 (415) 555-0199"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-neutral-700">System Prompt Instructions</CardTitle>
            <CardDescription>
              Custom directives for your restaurant, e.g. "Always ask if they want to add a beverage for $2."
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              className="min-h-[160px]"
            />
          </CardContent>
          <CardFooter className="justify-between">
            <span className="text-xs text-muted-foreground">
              {systemPrompt.length} characters
            </span>
            <Button type="submit">
              {saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
              {saved ? 'Saved' : 'Save changes'}
            </Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
