import { Service } from '../types/Service'

type Props = {
	selectedServices: Service[]
}

export const Total = ({ selectedServices }: Props) => {
	const total = selectedServices.reduce(
		(sum, service) => sum + service.price,
		0
	)

	if (selectedServices.length === 0) {
		return null
	} else {
		return (
			<div className="flex flex-col gap-3 absolute bottom-0 bg-gray-200 w-full rounded-t-2xl pt-6 pb-4 px-3">
				<ul className="max-h-21 overflow-auto border-b pb-2 border-neutral-300">
					{selectedServices.map((service, index) => (
						<li
							key={index}
							className="flex justify-between items-center"
						>
							<div>{service.title}</div>
							<div>{service.price} ₽</div>
						</li>
					))}
				</ul>
				<div className="flex justify-between items-center">
					<p className="font-bold">Сумма: {total} ₽</p>
					<button className="py-2 px-3 bg-blue-900 text-white rounded-lg transition text-base hover:bg-blue-700">
						Оформить заказ
					</button>
				</div>
			</div>
		)
	}
}
