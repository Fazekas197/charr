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
		tabs: {
			slots: {
				list: "relative flex group",
				trigger: "rounded-full",
			},
			variants: {
				variant: {
					pill: {
						list: "bg-elevated rounded-full",
						indicator: "rounded-full shadow-xs",
					},
				},
				orientation: {
					horizontal: {
						list: "w-auto fixed bottom-5 left-1/2 -translate-x-1/2 z-50 shadow-lg",
					},
				},
				// size: {
				// 	md: {
				// 		trigger: "px-4 py-2  gap-1.5",
				// 	},
				// },
			},
			compoundVariants: [
				{
					orientation: "horizontal",
					variant: "pill",
					class: {
						indicator: "inset-y-0",
					},
				},
			],
		},
	},
});
