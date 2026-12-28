import {verifyIndependentDisclosure} from './signed-anchor.mjs';
import {readChainAnchorQuorum} from './chain-anchor.mjs';

/** Combine laboratory issuer authorization and independent provider agreement.
 * No account request or signing; the source of truth remains externally supplied.
 * A receipt is a local verification observation, not a transaction or certification.
 */
export async function verifyDualAnchor({proof,signedAnchor,trustedKey,scope,providers,config}){
 const checkedAt=Math.floor(Date.now()/1000);
 if(!await verifyIndependentDisclosure(proof,signedAnchor,trustedKey,scope,checkedAt)){
  return {valid:false,reason:'issuer-or-proof-invalid'};
 }
 // Never call the network for a malformed, expired or unauthorized signed proof.
 try{
  const anchor=await readChainAnchorQuorum(providers,config,scope);
  if(anchor.root!==signedAnchor.root)return {valid:false,reason:'anchor-root-mismatch'};
  const verifiedAt=Math.floor(Date.now()/1000);
  if(!await verifyIndependentDisclosure(proof,signedAnchor,trustedKey,scope,verifiedAt)){
   return {valid:false,reason:'issuer-or-proof-expired-during-verification'};
  }
  return {valid:true,observation:{
   mode:'issuer-and-two-provider-reported-finalized',scope,root:anchor.root,
   chainId:anchor.chainId,address:anchor.address,blockNumber:anchor.blockNumber,
   blockHash:anchor.blockHash,blockTimestamp:anchor.timestamp,verifiedAt,
   signedAnchorExpiresAt:signedAnchor.expiresAt
  }};
 }catch{return {valid:false,reason:'chain-check-unavailable-or-inconsistent'}}
}
