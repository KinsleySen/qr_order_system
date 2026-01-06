export default defineAppConfig({
  // https://ui.nuxt.com/getting-started/theme#design-system
  ui: {
    colors: {
      primary: "amber",
      neutral: "stone",
    },
    button: {
      defaultVariants: {
        // Set default button color to neutral
        // color: 'neutral'
      },
    },
    card: {
      variants: {
        variant: {
        
          solid: {
            root: "bg-inverted text-inverted",
          },
          outline: {
            root: "bg-inverted ring ring-default divide-y divide-default",
          },
          soft: {
            root: "bg-white bg-inverted text-inverted divide-y divide-default shadow-md",
          },
          subtle: {
            root: "bg-inverted ring ring-default divide-y divide-default",
          },
        },
      },
      defaultVariants: {
        variant: "soft",
      },
    },
  },
});
