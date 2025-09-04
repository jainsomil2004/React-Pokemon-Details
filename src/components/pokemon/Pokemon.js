import React from 'react'

export const Pokemon = ({ pokemon }) => {
	const data = pokemon?.data;

	if (!data) {
		return ;
	}

	return (
		<div className="card outlined px-50 py-30" style={{ width: '900px' }}>
			<div className="card-header">
				<h4 className="card-title">
					Pokemon Details
				</h4>
			</div>
			<div className="card-body">
				<div>
					<p>
						<strong>ID: </strong>
						<span data-testid="pokemon-id">{data.id}</span>
					</p>
					<p>
						<strong>Name: </strong>
						<span data-testid="pokemon-name">{data.name}</span>
					</p>
					<p>
						<strong>Type: </strong>
					</p>
					<ul data-testid="pokemon-types">
						{
							data.type.length > 0 && (
								data.type.map((ele) => (
									<li data-testid={`pokemon-type-${ele}`}>{ele}</li>
								))
							)
						}
						
					</ul>
					<p>
						<strong>Height: </strong>
						<span data-testid="pokemon-height">{data.height}</span>
					</p>
					<p>
						<strong>Weight: </strong>
						<span data-testid="pokemon.weight">{data.weight}</span>
					</p>
					<p>
						<strong data-testid="pokemon-weeknesses">
							Weaknesses:
						</strong>
					</p>
					<ol>
						{data.weaknesses.length > 0 && (
							data.weaknesses.map((ele) => (
								<li>{ele}</li>
							))
						)}
						
						
					</ol>
				</div>
			</div>
		</div>
	)
}







