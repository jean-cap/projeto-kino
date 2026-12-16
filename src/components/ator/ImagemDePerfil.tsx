'use client';

import Wrap from "@/components/template/Wrap";
import ImagemComFallback from "@/components/template/ImagemComFallback";
import Flex from "@/components/template/Flex";
import {User} from "@phosphor-icons/react";

export interface ImagemDePerfilProps {
    url: string;
    imgAlt: string;
}

export default function ImagemDePerfil(props: ImagemDePerfilProps) {
    return (
        <div className={`absolute rounded-full p-3 bg-zinc-900
            w-60 md:w-75 md:h-72 lg:w-80 lg:h-80
            left-1/2 transform -translate-x-1/2 -translate-y-3/4
        `}>
            <Wrap className={'relative h-full w-full rounded-full'}>
                <ImagemComFallback url={props.url} imgAlt={props.imgAlt}>
                    <Flex className={'w-full h-full'}>
                        <User className={'w-3/4 h-4/5 text-zinc-500'}/>
                    </Flex>
                </ImagemComFallback>
            </Wrap>
        </div>
    );
}