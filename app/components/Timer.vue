<template>
	<div class="space-y-6">
		<div class="space-y-2">
			<div
				class="flex items-center justify-center text-7xl tabular-nums select-none"
			>
				<template v-for="(unit, i) in displayParts" :key="unit.key">
					<span v-if="i > 0" class="text-white/50">:</span>
					<input
						:value="String(unit.value).padStart(2, '0')"
						type="text"
						inputmode="numeric"
						pattern="[0-9]*"
						enterkeyhint="done"
						autocomplete="off"
						role="spinbutton"
						:aria-label="unit.label"
						:aria-valuenow="unit.value"
						:aria-valuemin="0"
						:aria-valuemax="unit.max"
						:readonly="status !== 'idle'"
						class="w-[2.1ch] select-text rounded-xl bg-transparent px-1 text-center outline-none transition-colors"
						:class="[
							status === 'idle'
								? 'cursor-ns-resize touch-none hover:bg-white/10 focus:bg-white/10'
								: '',
							isDragging && dragKey === unit.key
								? 'text-primary bg-white/10'
								: '',
						]"
						@pointerdown="onPointerDown($event, unit)"
						@pointermove="onPointerMove($event, unit)"
						@pointerup="endDrag"
						@pointercancel="endDrag"
						@wheel.prevent="onWheel($event, unit)"
						@focus="onFocus"
						@input="onInput($event, unit)"
						@blur="onBlur($event, unit)"
						@keydown.enter="
							($event.target as HTMLInputElement).blur()
						"
						@keydown.up.prevent="nudge(unit, 1)"
						@keydown.down.prevent="nudge(unit, -1)"
					/>
				</template>
			</div>

			<p
				v-if="status === 'idle'"
				class="text-center text-sm text-white/50"
			>
				Drag the numbers, or tap to type
			</p>
		</div>

		<div class="space-y-2">
			<UButton
				:label="buttonLabel"
				:color="status === 'finished' ? 'error' : 'primary'"
				:disabled="status === 'idle' && durationSeconds === 0"
				@click="toggleTimer"
			/>
			<UButton
				v-if="status !== 'finished'"
				label="Reset"
				variant="outline"
				:disabled="status === 'idle'"
				@click="resetTimer"
			/>
		</div>
	</div>
</template>

<script lang="ts" setup>
	type Unit = "h" | "m" | "s";
	type TimerUnit = { key: Unit; label: string; max: number };

	const UNITS: TimerUnit[] = [
		{ key: "h", label: "Hours", max: 23 },
		{ key: "m", label: "Minutes", max: 59 },
		{ key: "s", label: "Seconds", max: 59 },
	];

	const STEP_PX = 24; // how far you drag for each +1 / -1

	const duration = reactive<Record<Unit, number>>({ h: 0, m: 0, s: 0 });
	const durationSeconds = computed(
		() => duration.h * 3600 + duration.m * 60 + duration.s,
	);

	const remaining = ref(durationSeconds.value);
	const status = ref<"idle" | "running" | "paused" | "finished">("idle");

	let endTime = 0;
	let intervalId: ReturnType<typeof setInterval> | null = null;

	// while idle, the display follows the duration you set
	watch(durationSeconds, (value) => {
		if (status.value === "idle") remaining.value = value;
	});

	// the display always renders from `remaining`
	const displayParts = computed(() => {
		const values: Record<Unit, number> = {
			h: Math.floor(remaining.value / 3600),
			m: Math.floor((remaining.value % 3600) / 60),
			s: remaining.value % 60,
		};
		return UNITS.map((unit) => ({ ...unit, value: values[unit.key] }));
	});

	const buttonLabel = computed(() => {
		if (status.value === "finished") return "Stop";
		if (status.value === "running") return "Pause";
		return status.value === "paused" ? "Resume" : "Start";
	});

	/* ---------- dragging + typing ---------- */

	const DRAG_THRESHOLD = 6; // px of movement before a tap becomes a drag

	const dragKey = ref<Unit | null>(null);
	const isDragging = ref(false);
	let dragStartY = 0;
	let dragStartValue = 0;

	function setUnit(unit: TimerUnit, value: number) {
		const size = unit.max + 1;
		duration[unit.key] = ((value % size) + size) % size; // wraps around
	}

	function nudge(unit: TimerUnit, amount: number) {
		if (status.value !== "idle") return;
		setUnit(unit, duration[unit.key] + amount);
	}

	function onPointerDown(e: PointerEvent, unit: TimerUnit) {
		if (status.value !== "idle") return;
		(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
		dragKey.value = unit.key;
		isDragging.value = false;
		dragStartY = e.clientY;
		dragStartValue = duration[unit.key];
	}

	function onPointerMove(e: PointerEvent, unit: TimerUnit) {
		if (dragKey.value !== unit.key) return;
		const delta = dragStartY - e.clientY;

		if (!isDragging.value) {
			if (Math.abs(delta) < DRAG_THRESHOLD) return; // still a tap
			isDragging.value = true;
			(e.currentTarget as HTMLInputElement).blur(); // closes the keyboard
			window.getSelection()?.removeAllRanges();
		}

		setUnit(unit, dragStartValue + Math.round(delta / STEP_PX));
	}

	function endDrag() {
		dragKey.value = null;
		isDragging.value = false;
	}

	function onWheel(e: WheelEvent, unit: TimerUnit) {
		nudge(unit, e.deltaY < 0 ? 1 : -1);
	}

	// select everything on focus, so the first digit you type replaces the value
	function onFocus(e: FocusEvent) {
		if (status.value !== "idle") return;
		const el = e.target as HTMLInputElement;
		setTimeout(() => el.setSelectionRange(0, el.value.length), 0);
	}

	// digits shift in from the right, like a phone timer: "5" then "3" gives 53
	function onInput(e: Event, unit: TimerUnit) {
		if (status.value !== "idle") return;
		const el = e.target as HTMLInputElement;
		const digits = el.value.replace(/\D/g, "").slice(-2);
		duration[unit.key] = Math.min(unit.max, Number(digits || 0));
		el.value = String(duration[unit.key]).padStart(2, "0");
	}

	function onBlur(e: FocusEvent, unit: TimerUnit) {
		(e.target as HTMLInputElement).value = String(
			duration[unit.key],
		).padStart(2, "0");
	}

	/* ---------- countdown ---------- */

	function clearTimer() {
		if (intervalId) clearInterval(intervalId);
		intervalId = null;
	}

	function tick() {
		remaining.value = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
		if (remaining.value === 0) {
			clearTimer();
			status.value = "finished";
			startAlarm();
		}
	}

	function startTimer() {
		unlockAudio(); // <-- new
		if (remaining.value === 0) remaining.value = durationSeconds.value;
		endTime = Date.now() + remaining.value * 1000;
		status.value = "running";
		intervalId = setInterval(tick, 250);
	}

	function pauseTimer() {
		clearTimer();
		status.value = "paused";
	}

	function toggleTimer() {
		if (status.value === "finished") return resetTimer(); // Stop
		status.value === "running" ? pauseTimer() : startTimer();
	}

	function resetTimer() {
		clearTimer();
		stopAlarm();
		status.value = "idle";
		remaining.value = durationSeconds.value;
	}

	/* ---------- alarm sound ---------- */

	const ALARM_CYCLE_MS = 2000; // time between the start of each group of beeps

	let audioCtx: AudioContext | null = null;
	let alarmIntervalId: ReturnType<typeof setInterval> | null = null;
	const activeOscillators = new Set<OscillatorNode>();

	// browsers only allow audio after a user gesture, so call this from the Start click
	function unlockAudio() {
		audioCtx ??= new AudioContext();
		if (audioCtx.state === "suspended") audioCtx.resume();
	}

	function playBeeps() {
		navigator.vibrate?.([200, 100, 200, 100, 200]);
		if (!audioCtx) return;

		const BEEPS = 4;
		for (let i = 0; i < BEEPS; i++) {
			const start = audioCtx.currentTime + i * 0.35;
			const osc = audioCtx.createOscillator();
			const gain = audioCtx.createGain();

			osc.type = "sine";
			osc.frequency.value = 880;

			// quick fade in/out so the beeps don't click
			gain.gain.setValueAtTime(0, start);
			gain.gain.linearRampToValueAtTime(0.3, start + 0.02);
			gain.gain.linearRampToValueAtTime(0, start + 0.25);

			osc.connect(gain).connect(audioCtx.destination);
			osc.start(start);
			osc.stop(start + 0.3);

			// remember it so Stop can silence beeps that are already scheduled
			activeOscillators.add(osc);
			osc.onended = () => activeOscillators.delete(osc);
		}
	}

	function startAlarm() {
		stopAlarm();
		playBeeps();
		alarmIntervalId = setInterval(playBeeps, ALARM_CYCLE_MS);
	}

	function stopAlarm() {
		if (alarmIntervalId) clearInterval(alarmIntervalId);
		alarmIntervalId = null;

		activeOscillators.forEach((osc) => {
			try {
				osc.stop();
			} catch {
				// already stopped
			}
		});
		activeOscillators.clear();
		navigator.vibrate?.(0); // cancels any vibration in progress
	}

	onBeforeUnmount(() => {
		clearTimer();
		stopAlarm();
		audioCtx?.close();
	});
</script>
