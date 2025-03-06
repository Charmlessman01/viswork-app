export interface ChartData {
	date: Date;
	cars: number;
	motorcycles: number;
	buses: number;
	trucks: number;
	bikes: number;
}

export interface Detection {
	id: string;
	class: string;
	timestamp: Date;
	cctv: string;
}
