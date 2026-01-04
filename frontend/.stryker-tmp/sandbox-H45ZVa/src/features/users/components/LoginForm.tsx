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
import { useAuthTokenMutation } from '../hooks/use-users';
interface LoginFormProps {
  token: string;
  onLogin: (token: string) => void;
  onLogout: () => void;
}
export function LoginForm({
  token,
  onLogin,
  onLogout
}: LoginFormProps) {
  if (stryMutAct_9fa48("763")) {
    {}
  } else {
    stryCov_9fa48("763");
    const {
      t
    } = useTranslation();
    const [email, setEmail] = useState(stryMutAct_9fa48("764") ? "Stryker was here!" : (stryCov_9fa48("764"), ''));
    const [password, setPassword] = useState(stryMutAct_9fa48("765") ? "Stryker was here!" : (stryCov_9fa48("765"), ''));
    const [error, setError] = useState<string | null>(null);
    const authTokenMutation = useAuthTokenMutation();
    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
      if (stryMutAct_9fa48("766")) {
        {}
      } else {
        stryCov_9fa48("766");
        event.preventDefault();
        setError(null);
        if (stryMutAct_9fa48("769") ? !email && !password : stryMutAct_9fa48("768") ? false : stryMutAct_9fa48("767") ? true : (stryCov_9fa48("767", "768", "769"), (stryMutAct_9fa48("770") ? email : (stryCov_9fa48("770"), !email)) || (stryMutAct_9fa48("771") ? password : (stryCov_9fa48("771"), !password)))) {
          if (stryMutAct_9fa48("772")) {
            {}
          } else {
            stryCov_9fa48("772");
            setError(t(stryMutAct_9fa48("773") ? "" : (stryCov_9fa48("773"), 'users.validation.login')));
            return;
          }
        }
        try {
          if (stryMutAct_9fa48("774")) {
            {}
          } else {
            stryCov_9fa48("774");
            const tokenResponse = await authTokenMutation.mutateAsync(stryMutAct_9fa48("775") ? {} : (stryCov_9fa48("775"), {
              username: email,
              password
            }));
            if (stryMutAct_9fa48("778") ? typeof window === 'undefined' : stryMutAct_9fa48("777") ? false : stryMutAct_9fa48("776") ? true : (stryCov_9fa48("776", "777", "778"), typeof window !== (stryMutAct_9fa48("779") ? "" : (stryCov_9fa48("779"), 'undefined')))) {
              if (stryMutAct_9fa48("780")) {
                {}
              } else {
                stryCov_9fa48("780");
                localStorage.setItem(stryMutAct_9fa48("781") ? "" : (stryCov_9fa48("781"), 'authToken'), tokenResponse.access_token);
              }
            }
            onLogin(tokenResponse.access_token);
            setPassword(stryMutAct_9fa48("782") ? "Stryker was here!" : (stryCov_9fa48("782"), ''));
          }
        } catch (err) {
          if (stryMutAct_9fa48("783")) {
            {}
          } else {
            stryCov_9fa48("783");
            console.error(stryMutAct_9fa48("784") ? "" : (stryCov_9fa48("784"), 'Failed to login'), err);
            setError(t(stryMutAct_9fa48("785") ? "" : (stryCov_9fa48("785"), 'users.loginError')));
          }
        }
      }
    };
    return <Card>
      <CardHeader>
        <CardTitle>{t(stryMutAct_9fa48("786") ? "" : (stryCov_9fa48("786"), 'users.loginTitle'))}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-sm font-medium mb-2">
              {t(stryMutAct_9fa48("787") ? "" : (stryCov_9fa48("787"), 'users.email'))}
            </label>
            <Input id="login-email" type="email" value={email} onChange={stryMutAct_9fa48("788") ? () => undefined : (stryCov_9fa48("788"), event => setEmail(event.target.value))} autoComplete="username" required />
          </div>
          <div>
            <label htmlFor="login-password" className="block text-sm font-medium mb-2">
              {t(stryMutAct_9fa48("789") ? "" : (stryCov_9fa48("789"), 'users.password'))}
            </label>
            <Input id="login-password" type="password" value={password} onChange={stryMutAct_9fa48("790") ? () => undefined : (stryCov_9fa48("790"), event => setPassword(event.target.value))} autoComplete="current-password" required />
          </div>

          {stryMutAct_9fa48("793") ? error || <div role="alert" className="rounded-md border border-destructive bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </div> : stryMutAct_9fa48("792") ? false : stryMutAct_9fa48("791") ? true : (stryCov_9fa48("791", "792", "793"), error && <div role="alert" className="rounded-md border border-destructive bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </div>)}

          <div className="flex flex-col gap-2">
            <Button type="submit" disabled={authTokenMutation.isPending}>
              {authTokenMutation.isPending ? t(stryMutAct_9fa48("794") ? "" : (stryCov_9fa48("794"), 'users.signingIn')) : t(stryMutAct_9fa48("795") ? "" : (stryCov_9fa48("795"), 'users.signIn'))}
            </Button>
            {stryMutAct_9fa48("798") ? token || <Button type="button" variant="outline" onClick={onLogout}>
                {t('users.signOut')}
              </Button> : stryMutAct_9fa48("797") ? false : stryMutAct_9fa48("796") ? true : (stryCov_9fa48("796", "797", "798"), token && <Button type="button" variant="outline" onClick={onLogout}>
                {t(stryMutAct_9fa48("799") ? "" : (stryCov_9fa48("799"), 'users.signOut'))}
              </Button>)}
          </div>
        </form>
      </CardContent>
    </Card>;
  }
}