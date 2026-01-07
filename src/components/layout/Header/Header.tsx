import { Plane } from 'lucide-react'

export const Header = () => {
	return (
		<header className="py-6 px-3 flex justify-between items-center">
			<Plane color="white" />
			<h1 className="text-xl text-center px-3 text-white">
				Дополнительные услуги
			</h1>
		</header>
	)
}
