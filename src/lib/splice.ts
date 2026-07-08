
import { JoinMode, Predicate, toGenerator } from "..";
import { SourceList } from "./abstract";
import { FixedList } from "./simple";
import { TakeList } from "./take";

/** Output of {@link AbstractList.splice} */
export class SpliceList<T> extends SourceList<T, T> {
    constructor (
        source: Iterable<T>,
        public start: Predicate<T, SpliceList<T>> | number,
        public length: Predicate<T, SpliceList<T>> | number,
        public f?: (x: FixedList<T, T>) => Iterable<T>,
        public lazy = false,
        public padEnd: JoinMode | boolean = false,
        public def?: T,
        public leftOnNegative = false
    ) { super(source); }

    *[Symbol.iterator]() {
        if (typeof this.start === "function")
        {
            if (typeof this.length === "function")
            {
                // start funzione
                // length funzione
            }
            else if (this.length < 0)
            {
                if (this.leftOnNegative)
                {
                    // start funzione
                    // length negativo left
                }
                else
                {
                    // start funzione
                    // length negativo
                }
            }
            else
            {
                // start funzione
                // length positivo
            }
        }
        else if (this.start < 0)
        {
            if (typeof this.length === "function")
            {
                // start negativo
                // length funzione
            }
            else if (this.length < 0)
            {
                if (this.leftOnNegative)
                {
                    // start negativo
                    // length negativo left
                }
                else
                {
                    // start negativo
                    // length negativo
                }
            }
            else
            {
                // start negativo
                // length positivo
            }
        }
        else 
        {
            if (typeof this.length === "function")
            {
                // start positivo
                // length funzione
            }
            else if (this.length < 0)
            {
                if (this.leftOnNegative)
                {
                    // start positivo
                    // length negativo left
                }
                else
                {
                    // start positivo
                    // length negativo
                }
            }
            else
            {
                // start positivo
                // length positivo
                using iter = this.source[Symbol.iterator]();
                yield* TakeList.take(iter, this.start);

                const temp = new FixedList(TakeList.take(iter, this.length));
                if (this.f) yield* this.f(this.lazy ? temp : temp.calc());
                else temp.calc(); // Forces the evaluation if there is no function, otherwise the selected part would not be removed
                yield* toGenerator(iter);
            }
        }
    }
}