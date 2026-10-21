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
		formField: { slots: { label: "text-white/50 text-base" } },
		input: {
			slots: {
				root: "w-full",
				base: "rounded-xl placeholder:text-white/40",
			},
			variants: {
				variant: {
					outline: "ring-white px-3 py-2",
				},
			},
		},
		textarea: {
			slots: {
				root: "w-full",
				base: "rounded-xl placeholder:text-white/40",
			},
			variants: {
				variant: {
					outline: "ring-white px-3 py-2",
				},
			},
		},
		select: {
			slots: {
				base: "rounded-xl  w-full",
				placeholder: "text-white/40",
				trailingIcon: "text-white",
			},
			variants: {
				variant: {
					outline: "ring-white px-3 py-2",
				},
			},
		},
	},
});
