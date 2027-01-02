/** A Pokemon with everything it evolves into. The whole family, when it is the first one. */
export interface EvolutionMember {
    name: string;
    image: string | null;
    /** Empty for the last Pokemon of a branch. */
    evolvesInto: EvolutionMember[];
}
