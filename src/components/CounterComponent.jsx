import { useState } from 'preact/hooks'

export default function Counter() {
	const [counter, setCounter] = useState(0)

	return (
		<div>
			<span class="text-3xl mx-4">{counter}</span>
			<button
				class="border rounded-xl px-3 py-1 text-xl"
				onClick={() => setCounter(counter + 1)}
			>
				+
			</button>
			<button
				class="border rounded-xl px-3 py-1 text-xl ml-1"
				onClick={() => {
					if (counter > 0) {
						setCounter(counter - 1)
					}
				}}
			>
				-
			</button>
		</div>
	)
}
