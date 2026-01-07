import { Service } from '@/types/Service'
import { Plus, X} from 'lucide-react'

type Props = {
	service: Service
	onAdd: (service: Service) => void
	isSelected: boolean
}

export const ServiceItem = ({ service, isSelected, onAdd }: Props) => {
	return (
		<div className="flex justify-between items-center bg-white rounded-2xl py-2 px-4 text-black border border-neutral-500">
			<div className="flex flex-col">
				<h3 className="font-bold">{service.title}</h3>
				<p className="flex gap-2 text-sm">{service.price} ₽</p>
			</div>

			<button
				onClick={() => onAdd(service)}
				 className={`p-2 rounded-lg w-auto flex-none transition 
          ${isSelected ? 'bg-neutral-500 hover:bg-neutral-700' : 'bg-blue-600 hover:bg-blue-800'}`}
      >
        {isSelected ? <X color='white' /> : <Plus color='white' />}
			</button>
		</div>
	)
}
