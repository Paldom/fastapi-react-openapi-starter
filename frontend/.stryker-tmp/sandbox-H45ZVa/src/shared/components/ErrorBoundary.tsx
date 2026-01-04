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
import { Component, type ErrorInfo, type ReactNode } from 'react';
interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}
interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = stryMutAct_9fa48("943") ? {} : (stryCov_9fa48("943"), {
      hasError: stryMutAct_9fa48("944") ? true : (stryCov_9fa48("944"), false),
      error: null
    });
  }
  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    if (stryMutAct_9fa48("945")) {
      {}
    } else {
      stryCov_9fa48("945");
      return stryMutAct_9fa48("946") ? {} : (stryCov_9fa48("946"), {
        hasError: stryMutAct_9fa48("947") ? false : (stryCov_9fa48("947"), true),
        error
      });
    }
  }
  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    if (stryMutAct_9fa48("948")) {
      {}
    } else {
      stryCov_9fa48("948");
      console.error(stryMutAct_9fa48("949") ? "" : (stryCov_9fa48("949"), 'ErrorBoundary caught an error:'), error, errorInfo);
    }
  }
  handleReset = (): void => {
    if (stryMutAct_9fa48("950")) {
      {}
    } else {
      stryCov_9fa48("950");
      this.setState(stryMutAct_9fa48("951") ? {} : (stryCov_9fa48("951"), {
        hasError: stryMutAct_9fa48("952") ? true : (stryCov_9fa48("952"), false),
        error: null
      }));
    }
  };
  render(): ReactNode {
    if (stryMutAct_9fa48("953")) {
      {}
    } else {
      stryCov_9fa48("953");
      if (stryMutAct_9fa48("955") ? false : stryMutAct_9fa48("954") ? true : (stryCov_9fa48("954", "955"), this.state.hasError)) {
        if (stryMutAct_9fa48("956")) {
          {}
        } else {
          stryCov_9fa48("956");
          if (stryMutAct_9fa48("958") ? false : stryMutAct_9fa48("957") ? true : (stryCov_9fa48("957", "958"), this.props.fallback)) {
            if (stryMutAct_9fa48("959")) {
              {}
            } else {
              stryCov_9fa48("959");
              return this.props.fallback;
            }
          }
          return <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-8">
          <div className="max-w-md space-y-4 text-center">
            <h1 className="text-2xl font-bold text-destructive">Something went wrong</h1>
            <p className="text-muted-foreground">
              An unexpected error occurred. Please try refreshing the page.
            </p>
            {stryMutAct_9fa48("962") ? this.state.error || <details className="rounded-md border p-4 text-left text-sm">
                <summary className="cursor-pointer font-medium">Error details</summary>
                <pre className="mt-2 overflow-auto whitespace-pre-wrap text-xs text-muted-foreground">
                  {this.state.error.message}
                </pre>
              </details> : stryMutAct_9fa48("961") ? false : stryMutAct_9fa48("960") ? true : (stryCov_9fa48("960", "961", "962"), this.state.error && <details className="rounded-md border p-4 text-left text-sm">
                <summary className="cursor-pointer font-medium">Error details</summary>
                <pre className="mt-2 overflow-auto whitespace-pre-wrap text-xs text-muted-foreground">
                  {this.state.error.message}
                </pre>
              </details>)}
            <div className="flex justify-center gap-2">
              <button onClick={this.handleReset} className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                Try again
              </button>
              <button onClick={stryMutAct_9fa48("963") ? () => undefined : (stryCov_9fa48("963"), () => window.location.reload())} className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-accent">
                Refresh page
              </button>
            </div>
          </div>
        </div>;
        }
      }
      return this.props.children;
    }
  }
}