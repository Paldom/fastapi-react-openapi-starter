// @ts-nocheck
function stryNS_9fa48() {
  var g = typeof globalThis === 'object' && globalThis && globalThis.Math === Math && globalThis || new Function("return this")();
  var ns = g.__stryker__ || (g.__stryker__ = {});
  if (ns.activeMutant === undefined && g.process && g.process.env && g.process.env.__STRYKER_ACTIVE_MUTANT__) {
    ns.activeMutant = g.process.env.__STRYKER_ACTIVE_MUTANT__;
  }
  function retrieveNS() {
    return ns;
  }
  stryNS_9fa48 = retrieveNS;
  return retrieveNS();
}
stryNS_9fa48();
function stryCov_9fa48() {
  var ns = stryNS_9fa48();
  var cov = ns.mutantCoverage || (ns.mutantCoverage = {
    static: {},
    perTest: {}
  });
  function cover() {
    var c = cov.static;
    if (ns.currentTestId) {
      c = cov.perTest[ns.currentTestId] = cov.perTest[ns.currentTestId] || {};
    }
    var a = arguments;
    for (var i = 0; i < a.length; i++) {
      c[a[i]] = (c[a[i]] || 0) + 1;
    }
  }
  stryCov_9fa48 = cover;
  cover.apply(null, arguments);
}
function stryMutAct_9fa48(id) {
  var ns = stryNS_9fa48();
  function isActive(id) {
    if (ns.activeMutant === id) {
      if (ns.hitCount !== void 0 && ++ns.hitCount > ns.hitLimit) {
        throw new Error('Stryker: Hit count limit reached (' + ns.hitCount + ')');
      }
      return true;
    }
    return false;
  }
  stryMutAct_9fa48 = isActive;
  return isActive(id);
}
import { type FormEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/Card';
import { Input } from '@/shared/components/Input';
import { Button } from '@/shared/components/Button';
import { useUsersCreateMutation } from '../hooks/use-users';
export function RegisterForm() {
  if (stryMutAct_9fa48("800")) {
    {}
  } else {
    stryCov_9fa48("800");
    const {
      t
    } = useTranslation();
    const [email, setEmail] = useState(stryMutAct_9fa48("801") ? "Stryker was here!" : (stryCov_9fa48("801"), ''));
    const [password, setPassword] = useState(stryMutAct_9fa48("802") ? "Stryker was here!" : (stryCov_9fa48("802"), ''));
    const [error, setError] = useState<string | null>(null);
    const createUserMutation = useUsersCreateMutation();
    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
      if (stryMutAct_9fa48("803")) {
        {}
      } else {
        stryCov_9fa48("803");
        event.preventDefault();
        setError(null);
        if (stryMutAct_9fa48("806") ? !email && password.length < 8 : stryMutAct_9fa48("805") ? false : stryMutAct_9fa48("804") ? true : (stryCov_9fa48("804", "805", "806"), (stryMutAct_9fa48("807") ? email : (stryCov_9fa48("807"), !email)) || (stryMutAct_9fa48("810") ? password.length >= 8 : stryMutAct_9fa48("809") ? password.length <= 8 : stryMutAct_9fa48("808") ? false : (stryCov_9fa48("808", "809", "810"), password.length < 8)))) {
          if (stryMutAct_9fa48("811")) {
            {}
          } else {
            stryCov_9fa48("811");
            setError(t(stryMutAct_9fa48("812") ? "" : (stryCov_9fa48("812"), 'users.validation.register')));
            return;
          }
        }
        try {
          if (stryMutAct_9fa48("813")) {
            {}
          } else {
            stryCov_9fa48("813");
            await createUserMutation.mutateAsync(stryMutAct_9fa48("814") ? {} : (stryCov_9fa48("814"), {
              email,
              password
            }));
            setEmail(stryMutAct_9fa48("815") ? "Stryker was here!" : (stryCov_9fa48("815"), ''));
            setPassword(stryMutAct_9fa48("816") ? "Stryker was here!" : (stryCov_9fa48("816"), ''));
            setError(null);
          }
        } catch (err) {
          if (stryMutAct_9fa48("817")) {
            {}
          } else {
            stryCov_9fa48("817");
            console.error(stryMutAct_9fa48("818") ? "" : (stryCov_9fa48("818"), 'Failed to create user'), err);
            setError(t(stryMutAct_9fa48("819") ? "" : (stryCov_9fa48("819"), 'users.createError')));
          }
        }
      }
    };
    return <Card>
      <CardHeader>
        <CardTitle>{t(stryMutAct_9fa48("820") ? "" : (stryCov_9fa48("820"), 'users.registerTitle'))}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="register-email" className="block text-sm font-medium mb-2">
              {t(stryMutAct_9fa48("821") ? "" : (stryCov_9fa48("821"), 'users.email'))}
            </label>
            <Input id="register-email" type="email" value={email} onChange={stryMutAct_9fa48("822") ? () => undefined : (stryCov_9fa48("822"), event => setEmail(event.target.value))} autoComplete="email" required />
          </div>
          <div>
            <label htmlFor="register-password" className="block text-sm font-medium mb-2">
              {t(stryMutAct_9fa48("823") ? "" : (stryCov_9fa48("823"), 'users.password'))}
            </label>
            <Input id="register-password" type="password" value={password} onChange={stryMutAct_9fa48("824") ? () => undefined : (stryCov_9fa48("824"), event => setPassword(event.target.value))} autoComplete="new-password" required />
          </div>

          {stryMutAct_9fa48("827") ? error || <div role="alert" className="rounded-md border border-destructive bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </div> : stryMutAct_9fa48("826") ? false : stryMutAct_9fa48("825") ? true : (stryCov_9fa48("825", "826", "827"), error && <div role="alert" className="rounded-md border border-destructive bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </div>)}

          {stryMutAct_9fa48("830") ? createUserMutation.isSuccess || <output className="block rounded-md border border-primary bg-primary/10 p-3 text-sm text-primary">
              {t('users.createSuccess')}
            </output> : stryMutAct_9fa48("829") ? false : stryMutAct_9fa48("828") ? true : (stryCov_9fa48("828", "829", "830"), createUserMutation.isSuccess && <output className="block rounded-md border border-primary bg-primary/10 p-3 text-sm text-primary">
              {t(stryMutAct_9fa48("831") ? "" : (stryCov_9fa48("831"), 'users.createSuccess'))}
            </output>)}

          <Button type="submit" disabled={createUserMutation.isPending} className="w-full">
            {createUserMutation.isPending ? t(stryMutAct_9fa48("832") ? "" : (stryCov_9fa48("832"), 'users.creating')) : t(stryMutAct_9fa48("833") ? "" : (stryCov_9fa48("833"), 'users.create'))}
          </Button>
        </form>
      </CardContent>
    </Card>;
  }
}