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
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

/**
 * Displays a callout for user attention.
 */
const meta = (stryMutAct_9fa48("95") ? {} : (stryCov_9fa48("95"), {
  title: stryMutAct_9fa48("96") ? "" : (stryCov_9fa48("96"), "ui/Alert"),
  component: Alert,
  tags: stryMutAct_9fa48("97") ? [] : (stryCov_9fa48("97"), [stryMutAct_9fa48("98") ? "" : (stryCov_9fa48("98"), "autodocs")]),
  argTypes: stryMutAct_9fa48("99") ? {} : (stryCov_9fa48("99"), {
    variant: stryMutAct_9fa48("100") ? {} : (stryCov_9fa48("100"), {
      options: stryMutAct_9fa48("101") ? [] : (stryCov_9fa48("101"), [stryMutAct_9fa48("102") ? "" : (stryCov_9fa48("102"), "default"), stryMutAct_9fa48("103") ? "" : (stryCov_9fa48("103"), "destructive")]),
      control: stryMutAct_9fa48("104") ? {} : (stryCov_9fa48("104"), {
        type: stryMutAct_9fa48("105") ? "" : (stryCov_9fa48("105"), "radio")
      })
    })
  }),
  args: stryMutAct_9fa48("106") ? {} : (stryCov_9fa48("106"), {
    variant: stryMutAct_9fa48("107") ? "" : (stryCov_9fa48("107"), "default")
  }),
  render: stryMutAct_9fa48("108") ? () => undefined : (stryCov_9fa48("108"), args => <Alert {...args}>
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>
        You can add components to your app using the cli.
      </AlertDescription>
    </Alert>)
})) satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;
/**
 * The default form of the alert.
 */
export const Default: Story = {};

/**
 * Use the `destructive` alert to indicate a destructive action.
 */
export const Destructive: Story = stryMutAct_9fa48("109") ? {} : (stryCov_9fa48("109"), {
  render: stryMutAct_9fa48("110") ? () => undefined : (stryCov_9fa48("110"), args => <Alert {...args}>
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>
        Your session has expired. Please log in again.
      </AlertDescription>
    </Alert>),
  args: stryMutAct_9fa48("111") ? {} : (stryCov_9fa48("111"), {
    variant: stryMutAct_9fa48("112") ? "" : (stryCov_9fa48("112"), "destructive")
  })
});