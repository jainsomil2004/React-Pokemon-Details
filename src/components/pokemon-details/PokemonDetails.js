import React from 'react';
import { Pokemon } from '../pokemon/Pokemon';
export const PokemonDetails = () => {
	const [pokemon, setPokemon] = React.useState(null);
	const [id, setId] = React.useState(0);
	// const getPokemonById = id => {
	// }
	async function getPokemonById(id){
		if(id  < 1 || id > 151){
			console.log(id)
			alert("Pokemon ID must be between 1 and 151");
			return;
		}else{
			const response = await fetch(`https://jsonmock.hackerrank.com/api/pokemon?id=${id}`)
			const data = await response.json();
			console.log(JSON.stringify(data))
			setPokemon(data);
		}
	}

	function handleNext(){
		const next = pokemon?.data?.next_evolution?.[0];
		if(next){
			getPokemonById(parseInt(next.num))
		}
	}
	function handlePrev(){
		const prev = pokemon?.data?.prev_evolution?.[0];
		if(prev){
			getPokemonById(parseInt(prev.num))
		}
	}


	return (
		<div className="mt-50 layout-column justify-content-center align-items-center" >
			<Pokemon pokemon={pokemon} />
			<p>
				{
					pokemon?.data?.next_evolution ?   (
						<button data-testid="pokemon-next" onClick={handleNext} disabled={pokemon?.data?.next_evolution.length == 0}>Next Evolution</button>
					)
					 : (
						<button data-testid="pokemon-next" onClick={handleNext} disabled>Next Evolution</button>
					)
				}
				{
					pokemon?.data?.prev_evolution ? (
						<button data-testid="pokemon-prev" onClick={handlePrev} disabled={pokemon?.data?.prev_evolution.length == 0}>Previous Evolution</button>
					)
					: (
						<button data-testid="pokemon-prev" onClick={handlePrev} disabled>Previous Evolution</button>
					)
				}
				
				
			</p>
			<p>
				<input data-testid="id-input" value={id} onChange={(e) => setId(e.target.value)} type="number" placeholder='Pokemon Id'></input><button data-testid="random-pokemon" onClick={() => getPokemonById(id)} className='text'>Get Pokemon</button>
			</p>
		</div>
	)
}