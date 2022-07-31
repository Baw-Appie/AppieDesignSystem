export async function getRender() {
	const {render} = await import("vue-demi")
	return render
}