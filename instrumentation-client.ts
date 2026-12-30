import { initBotId } from "botid/client/core";

// The pages with an enquiry form. Add a page here when it gets the form,
// or its messages will be refused (see app/actions.ts).
// The check only works on Vercel.
if (process.env.BOT_CHECK) {
  initBotId({
    protect: [
      {
        path: "/",
        method: "POST",
        advancedOptions: { checkLevel: "basic" },
      },
      {
        path: "/contact",
        method: "POST",
        advancedOptions: { checkLevel: "basic" },
      },
    ],
  });
}
