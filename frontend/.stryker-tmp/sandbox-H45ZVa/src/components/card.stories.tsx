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
import { BellRing } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
const notifications = stryMutAct_9fa48("196") ? [] : (stryCov_9fa48("196"), [stryMutAct_9fa48("197") ? {} : (stryCov_9fa48("197"), {
  title: stryMutAct_9fa48("198") ? "" : (stryCov_9fa48("198"), "Your call has been confirmed."),
  description: stryMutAct_9fa48("199") ? "" : (stryCov_9fa48("199"), "1 hour ago")
}), stryMutAct_9fa48("200") ? {} : (stryCov_9fa48("200"), {
  title: stryMutAct_9fa48("201") ? "" : (stryCov_9fa48("201"), "You have a new message!"),
  description: stryMutAct_9fa48("202") ? "" : (stryCov_9fa48("202"), "1 hour ago")
}), stryMutAct_9fa48("203") ? {} : (stryCov_9fa48("203"), {
  title: stryMutAct_9fa48("204") ? "" : (stryCov_9fa48("204"), "Your subscription is expiring soon!"),
  description: stryMutAct_9fa48("205") ? "" : (stryCov_9fa48("205"), "2 hours ago")
})]);

/**
 * Displays a card with header, content, and footer.
 */
const meta = (stryMutAct_9fa48("206") ? {} : (stryCov_9fa48("206"), {
  title: stryMutAct_9fa48("207") ? "" : (stryCov_9fa48("207"), "ui/Card"),
  component: Card,
  tags: stryMutAct_9fa48("208") ? [] : (stryCov_9fa48("208"), [stryMutAct_9fa48("209") ? "" : (stryCov_9fa48("209"), "autodocs")]),
  argTypes: {},
  args: stryMutAct_9fa48("210") ? {} : (stryCov_9fa48("210"), {
    className: stryMutAct_9fa48("211") ? "" : (stryCov_9fa48("211"), "w-96")
  }),
  parameters: stryMutAct_9fa48("212") ? {} : (stryCov_9fa48("212"), {
    layout: stryMutAct_9fa48("213") ? "" : (stryCov_9fa48("213"), "centered")
  })
})) satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The default form of the card.
 */
export const Default: Story = stryMutAct_9fa48("214") ? {} : (stryCov_9fa48("214"), {
  render: stryMutAct_9fa48("215") ? () => undefined : (stryCov_9fa48("215"), args => <Card {...args}>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>You have 3 unread messages.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {notifications.map(stryMutAct_9fa48("216") ? () => undefined : (stryCov_9fa48("216"), (notification, index) => <div key={index} className="flex items-center gap-4">
            <BellRing className="size-6" />
            <div>
              <p>{notification.title}</p>
              <p className="text-foreground/60">{notification.description}</p>
            </div>
          </div>))}
      </CardContent>
      <CardFooter>
        <Button variant="link">Close</Button>
      </CardFooter>
    </Card>)
});

/**
 * Use the `CardAction` component to add interactive elements in the header.
 */
export const WithCardAction: Story = stryMutAct_9fa48("217") ? {} : (stryCov_9fa48("217"), {
  render: stryMutAct_9fa48("218") ? () => undefined : (stryCov_9fa48("218"), args => <Card {...args}>
      <CardHeader>
        <CardTitle>Team Settings</CardTitle>
        <CardDescription>Manage your team preferences</CardDescription>
        <CardAction>
          <Button size="sm" variant="outline">
            Edit
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p>Configure team members, permissions, and notifications.</p>
      </CardContent>
      <CardFooter>
        <Button variant="ghost">Cancel</Button>
        <Button className="ml-auto">Save Changes</Button>
      </CardFooter>
    </Card>)
});

/**
 * A minimal card with only content, no header or footer.
 */
export const MinimalCard: Story = stryMutAct_9fa48("219") ? {} : (stryCov_9fa48("219"), {
  render: stryMutAct_9fa48("220") ? () => undefined : (stryCov_9fa48("220"), args => <Card {...args}>
      <CardContent>
        <p className="text-sm">
          This is a minimal card with only content. Perfect for displaying
          simple information without the need for a header or footer.
        </p>
      </CardContent>
    </Card>)
});

/**
 * A card with only a header section, no content or footer.
 */
export const HeaderOnly: Story = stryMutAct_9fa48("221") ? {} : (stryCov_9fa48("221"), {
  render: stryMutAct_9fa48("222") ? () => undefined : (stryCov_9fa48("222"), args => <Card {...args}>
      <CardHeader>
        <CardTitle>Quick Stats</CardTitle>
        <CardDescription>
          Your account summary at a glance. Click for details.
        </CardDescription>
      </CardHeader>
    </Card>)
});