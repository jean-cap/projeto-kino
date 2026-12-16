'use client';

import Flex from "@/components/template/Flex";
import Titulo from "@/components/template/Titulo";
import Descricao from "@/components/template/Descricao";
import {XCircle} from "@phosphor-icons/react";

export interface DetalhesAtorProps {
    ator: AtorDetalhado;
}

function SemBiografia() {
    return (
        <Flex className={'text-zinc-600'}>
            <XCircle size={70}/>
            <Titulo texto={'Biografia não encontrada'} pequeno className={'w-fit text-center m-0 p-0'}/>
            <XCircle size={70}/>
        </Flex>
    );
}

export default function DetalhesAtor(props: DetalhesAtorProps) {
    return (
        <Flex col className={`bg-zinc-900 rounded-lg w-full justify-between items-center
            pt-16 md:pt-20 lg:pt-26
        `}>
            <Titulo texto={props.ator.nome} pequeno alinhar={"center"}/>
            <Flex className={'gap-5 flex-wrap font-semibold'}>
                {props.ator.genero && (
                    <span>Gênero: {props.ator.genero}</span>
                )}
                {props.ator.dataNascimento && (
                    <span>
                        Data de nascimento: {new Intl.DateTimeFormat('pt-BR').format(props.ator.dataNascimento)}
                    </span>
                )}
                {props.ator.localNascimento && (
                    <span>Local de nascimento: {props.ator.localNascimento}</span>
                )}
            </Flex>
            <Flex col className={'p-3 flex-1'}>
                {props.ator.biografia ? (
                    <>
                        <Titulo texto={'Biografia'} pequeno alinhar={'center'} className={'mb-0'}/>
                        <Descricao texto={props.ator.biografia} className={'text-justify mx-10 mb-5'}/>
                    </>
                ) : (
                    <SemBiografia/>
                )}
            </Flex>
        </Flex>
    );
}