export type DocExport = {name:string; kind:string; signature:string; fields?:{name:string;type:string;required:boolean|null;default:string}[]}
export type DocVariant = {
 id:string; route:string; label:string; description:string|null; source:string|null; entry:string|null;
 dependencies:string[]; install:string; files:{path:string;url:string}[]; interfaces:{file:string;exports:DocExport[]}[];
 elements:string[];sampleText:string[];attributes:string[];events:string[];responsive:string[];tokens:string[];usage:string|null;url:string|null;external:boolean;
 parts:{names:string[];file:string}[];sourceFacts:{file:string;facts:string[]}[];
 packageInfo:{importPath:string;usage:string;version:string;purpose:string;guidance:string[]}|null;
 options:string[];control:{label:string;value:string|number;min?:number;max?:number}|null
}
export type DocFamily = {id:string;name:string;category:string;block:boolean;route:string;variants:DocVariant[]}
