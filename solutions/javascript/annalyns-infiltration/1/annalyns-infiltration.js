export const knightIsAwake = false;
export const archerIsAwake = true;
export const prisonerIsAwake = false;
const petDogIsPresent = false;

export function canExecuteFastAttack(knightIsAwake) {
  if (!knightIsAwake) {
    return true;
  }else {
    return false;
  }
}

console.log(knightIsAwake);

export function canSpy(knightIsAwake, archerIsAwake, prisonerIsAwake) {
  if (knightIsAwake || archerIsAwake || prisonerIsAwake) {
    return true;
  } else{
    return false;
  }
}

export function canSignalPrisoner(archerIsAwake, prisonerIsAwake) {
  if (!archerIsAwake && prisonerIsAwake) {
    return true;
  } else {
    return false;
  }
}



export function canFreePrisoner(
  knightIsAwake,
  archerIsAwake,
  prisonerIsAwake,
  petDogIsPresent,
) {
  if (petDogIsPresent) {
    return !archerIsAwake;
  }

  return prisonerIsAwake && !knightIsAwake && !archerIsAwake;
}
