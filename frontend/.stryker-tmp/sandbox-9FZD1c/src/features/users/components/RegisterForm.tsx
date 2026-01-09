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
  if (stryMutAct_9fa48("600")) {
    {}
  } else {
    stryCov_9fa48("600");
    const {
      t
    } = useTranslation();
    const [email, setEmail] = useState(stryMutAct_9fa48("601") ? "Stryker was here!" : (stryCov_9fa48("601"), ''));
    const [password, setPassword] = useState(stryMutAct_9fa48("602") ? "Stryker was here!" : (stryCov_9fa48("602"), ''));
    const [error, setError] = useState<string | null>(null);
    const createUserMutation = useUsersCreateMutation();
    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
      if (stryMutAct_9fa48("603")) {
        {}
      } else {
        stryCov_9fa48("603");
        event.preventDefault();
        setError(null);
        if (stryMutAct_9fa48("606") ? !email && password.length < 8 : stryMutAct_9fa48("605") ? false : stryMutAct_9fa48("604") ? true : (stryCov_9fa48("604", "605", "606"), (stryMutAct_9fa48("607") ? email : (stryCov_9fa48("607"), !email)) || (stryMutAct_9fa48("610") ? password.length >= 8 : stryMutAct_9fa48("609") ? password.length <= 8 : stryMutAct_9fa48("608") ? false : (stryCov_9fa48("608", "609", "610"), password.length < 8)))) {
          if (stryMutAct_9fa48("611")) {
            {}
          } else {
            stryCov_9fa48("611");
            setError(t(stryMutAct_9fa48("612") ? "" : (stryCov_9fa48("612"), 'users.validation.register')));
            return;
          }
        }
        try {
          if (stryMutAct_9fa48("613")) {
            {}
          } else {
            stryCov_9fa48("613");
            await createUserMutation.mutateAsync(stryMutAct_9fa48("614") ? {} : (stryCov_9fa48("614"), {
              email,
              password
            }));
            setEmail(stryMutAct_9fa48("615") ? "Stryker was here!" : (stryCov_9fa48("615"), ''));
            setPassword(stryMutAct_9fa48("616") ? "Stryker was here!" : (stryCov_9fa48("616"), ''));
            setError(null);
          }
        } catch (err) {
          if (stryMutAct_9fa48("617")) {
            {}
          } else {
            stryCov_9fa48("617");
            console.error(stryMutAct_9fa48("618") ? "" : (stryCov_9fa48("618"), 'Failed to create user'), err);
            setError(t(stryMutAct_9fa48("619") ? "" : (stryCov_9fa48("619"), 'users.createError')));
          }
        }
      }
    };
    return <Card>
      <CardHeader>
        <CardTitle>{t(stryMutAct_9fa48("620") ? "" : (stryCov_9fa48("620"), 'users.registerTitle'))}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="register-email" className="block text-sm font-medium mb-2">
              {t(stryMutAct_9fa48("621") ? "" : (stryCov_9fa48("621"), 'users.email'))}
            </label>
            <Input id="register-email" type="email" value={email} onChange={stryMutAct_9fa48("622") ? () => undefined : (stryCov_9fa48("622"), event => setEmail(event.target.value))} autoComplete="email" required />
          </div>
          <div>
            <label htmlFor="register-password" className="block text-sm font-medium mb-2">
              {t(stryMutAct_9fa48("623") ? "" : (stryCov_9fa48("623"), 'users.password'))}
            </label>
            <Input id="register-password" type="password" value={password} onChange={stryMutAct_9fa48("624") ? () => undefined : (stryCov_9fa48("624"), event => setPassword(event.target.value))} autoComplete="new-password" required />
          </div>

          {stryMutAct_9fa48("627") ? error || <div role="alert" className="rounded-md border border-destructive bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </div> : stryMutAct_9fa48("626") ? false : stryMutAct_9fa48("625") ? true : (stryCov_9fa48("625", "626", "627"), error && <div role="alert" className="rounded-md border border-destructive bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </div>)}

          {stryMutAct_9fa48("630") ? createUserMutation.isSuccess || <output className="block rounded-md border border-primary bg-primary/10 p-3 text-sm text-primary">
              {t('users.createSuccess')}
            </output> : stryMutAct_9fa48("629") ? false : stryMutAct_9fa48("628") ? true : (stryCov_9fa48("628", "629", "630"), createUserMutation.isSuccess && <output className="block rounded-md border border-primary bg-primary/10 p-3 text-sm text-primary">
              {t(stryMutAct_9fa48("631") ? "" : (stryCov_9fa48("631"), 'users.createSuccess'))}
            </output>)}

          <Button type="submit" disabled={createUserMutation.isPending} className="w-full">
            {createUserMutation.isPending ? t(stryMutAct_9fa48("632") ? "" : (stryCov_9fa48("632"), 'users.creating')) : t(stryMutAct_9fa48("633") ? "" : (stryCov_9fa48("633"), 'users.create'))}
          </Button>
        </form>
      </CardContent>
    </Card>;
  }
}