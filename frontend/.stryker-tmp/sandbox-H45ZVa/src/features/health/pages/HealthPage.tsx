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
import { Activity, Database } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { StatusCard } from '../components/StatusCard';
import { useHealthLiveQuery, useHealthReadyQuery } from '../hooks/use-health';
import { Button } from '@/shared/components/Button';
export function HealthPage() {
  if (stryMutAct_9fa48("288")) {
    {}
  } else {
    stryCov_9fa48("288");
    const {
      t
    } = useTranslation();
    const liveQuery = useHealthLiveQuery();
    const readyQuery = useHealthReadyQuery();
    const isPending = stryMutAct_9fa48("291") ? liveQuery.isPending && readyQuery.isPending : stryMutAct_9fa48("290") ? false : stryMutAct_9fa48("289") ? true : (stryCov_9fa48("289", "290", "291"), liveQuery.isPending || readyQuery.isPending);
    const isError = stryMutAct_9fa48("294") ? liveQuery.isError && readyQuery.isError : stryMutAct_9fa48("293") ? false : stryMutAct_9fa48("292") ? true : (stryCov_9fa48("292", "293", "294"), liveQuery.isError || readyQuery.isError);
    const formatStatus = stryMutAct_9fa48("295") ? () => undefined : (stryCov_9fa48("295"), (() => {
      const formatStatus = (status?: string) => (stryMutAct_9fa48("298") ? status !== 'ok' : stryMutAct_9fa48("297") ? false : stryMutAct_9fa48("296") ? true : (stryCov_9fa48("296", "297", "298"), status === (stryMutAct_9fa48("299") ? "" : (stryCov_9fa48("299"), 'ok')))) ? t(stryMutAct_9fa48("300") ? "" : (stryCov_9fa48("300"), 'health.ok')) : t(stryMutAct_9fa48("301") ? "" : (stryCov_9fa48("301"), 'health.notOk'));
      return formatStatus;
    })());
    const retry = () => {
      if (stryMutAct_9fa48("302")) {
        {}
      } else {
        stryCov_9fa48("302");
        void liveQuery.refetch();
        void readyQuery.refetch();
      }
    };
    return <section className="p-8">
      <header className="mb-8 space-y-2">
        <h1 className="text-3xl font-bold">{t(stryMutAct_9fa48("303") ? "" : (stryCov_9fa48("303"), 'health.title'))}</h1>
        <p className="text-muted-foreground">{t(stryMutAct_9fa48("304") ? "" : (stryCov_9fa48("304"), 'health.subtitle'))}</p>
      </header>

      {isPending ? <div className="rounded-md border border-dashed border-muted-foreground/40 p-6 text-muted-foreground">
          {t(stryMutAct_9fa48("305") ? "" : (stryCov_9fa48("305"), 'common.loading'))}
        </div> : null}

      {isError ? <div className="mt-4 rounded-md border border-destructive bg-destructive/10 p-4 text-destructive">
          <p>{t(stryMutAct_9fa48("306") ? "" : (stryCov_9fa48("306"), 'health.error'))}</p>
          <Button variant="outline" className="mt-3" onClick={retry}>
            {t(stryMutAct_9fa48("307") ? "" : (stryCov_9fa48("307"), 'common.retry'))}
          </Button>
        </div> : null}

      {(stryMutAct_9fa48("310") ? !isPending || !isError : stryMutAct_9fa48("309") ? false : stryMutAct_9fa48("308") ? true : (stryCov_9fa48("308", "309", "310"), (stryMutAct_9fa48("311") ? isPending : (stryCov_9fa48("311"), !isPending)) && (stryMutAct_9fa48("312") ? isError : (stryCov_9fa48("312"), !isError)))) ? <div className="grid gap-4 md:grid-cols-2">
          <StatusCard title={t(stryMutAct_9fa48("313") ? "" : (stryCov_9fa48("313"), 'health.live'))} value={formatStatus(stryMutAct_9fa48("314") ? liveQuery.data.status : (stryCov_9fa48("314"), liveQuery.data?.status))} icon={Activity} />
          <StatusCard title={t(stryMutAct_9fa48("315") ? "" : (stryCov_9fa48("315"), 'health.ready'))} value={formatStatus(stryMutAct_9fa48("316") ? readyQuery.data.status : (stryCov_9fa48("316"), readyQuery.data?.status))} icon={Database} />
        </div> : null}
    </section>;
  }
}