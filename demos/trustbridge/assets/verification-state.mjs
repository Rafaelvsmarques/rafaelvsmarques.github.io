// A result is only valid for the exact input revision that initiated verification.
export function verificationState(){
 let version=0, result=null;
 return {
  invalidate(){version++;result=null},
  begin(){version++;result=null;return version},
  accept(token,value){if(token!==version)return false;result=value;return true},
  get value(){return result}
 };
}
