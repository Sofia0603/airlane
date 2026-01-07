import { Header } from '@/components/layout/Header/Header'
import { ServiceList } from '@/components/ordinary/ServiceList/ServiceList'
import { Total } from '@/components/ordinary/Total/Total'
import { services } from '@/data/services'
import { Service } from '@/types/Service'
import { useState } from 'react'

function App() {
	const [selectedServices, setSelectedServices] = useState<Service[]>([])

  const handleToggleService = (service: Service) => {
    setSelectedServices(prev => {
      if (prev.find(s => s.id === service.id)) {
        // если есть → убираем
        return prev.filter(s => s.id !== service.id)
      } else {
        // если нет → добавляем
        return [...prev, service]
      }
    })
  }

	return (
		<>
			<Header />
			<ServiceList
				services={services}
				onAdd={handleToggleService}
				selectedServices={selectedServices}
			/>

			<Total selectedServices={selectedServices} />
		</>
	)
}

export default App
