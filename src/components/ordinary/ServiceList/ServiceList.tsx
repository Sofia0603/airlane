import { ServiceItem } from '@/components/ordinary/ServiceItem/ServiceItem'
import { Service } from '@/types/Service'

type Props = {
	services: Service[]
	selectedServices: Service[]
	onAdd: (service: Service) => void
}

export const ServiceList = ({ services, selectedServices, onAdd }: Props) => {
	return (
		
		<div className="rounded-3xl bg-white h-full py-10">
			<div className="flex flex-col gap-3 px-3">
				{services.map(service => (
					<ServiceItem
						key={service.id}
						service={service}
						onAdd={onAdd}
						isSelected={!!selectedServices.find(s => s.id === service.id)}
					/>
				))}
			</div>
		</div>
	)
}
