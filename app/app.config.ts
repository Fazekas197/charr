export default defineAppConfig({
	ui: {
		button: {
			slots: {
				base: "rounded-full w-full justify-center text-lg! font-sencodary",
			},
			variants: {
				variant: {
					outline: "border-2 border-white text-white! text-lg!",
				},
			},
		},
	},
});
