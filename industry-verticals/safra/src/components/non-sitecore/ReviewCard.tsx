import {
  Field,
  ImageField,
  Text,
  TextField,
  NextImage as ContentSdkImage,
} from '@sitecore-content-sdk/nextjs';
import React from 'react';
import StarRating from './StarRating';
import { SitecoreItem } from '@/types/common';
import { User } from 'lucide-react';

type ReviewCardProps = SitecoreItem<{
  Avatar: ImageField;
  ReviewerName: TextField;
  Caption: TextField;
  Description: TextField;
  ReviewImage: ImageField;
  Rating: Field<number>;
}> & { isPageEditing?: boolean };

const ReviewCard = (props: ReviewCardProps) => {
  return (
    <>
      <div className="aspect-square min-h-96 w-full overflow-hidden rounded-[5px]">
        <ContentSdkImage className="image-cover rounded-[5px]" field={props.fields.ReviewImage} />
      </div>
      <div className="px-5">
        <div className="bg-background relative -top-15 flex min-h-70 flex-col items-center justify-between rounded-[5px] p-8 text-center shadow-[0_0_15px_rgba(0,0,0,0.15)]">
          {/* Image */}
          <div className="bg-background border-accent absolute -top-10 flex h-[66px] w-[66px] items-center justify-center rounded-full border-2">
            {props.fields.Avatar.value?.src || props.isPageEditing ? (
              <ContentSdkImage
                width={50}
                height={50}
                field={props.fields.Avatar}
                className="h-[50px] w-[50px] rounded-full"
              />
            ) : (
              <div className="!text-foreground bg-background-muted flex h-[50px] w-[50px] items-center justify-center rounded-full">
                <User className="size-8" />
              </div>
            )}
          </div>
          <div className="!text-foreground-light">
            <div className="text-center text-xl leading-normal font-bold tracking-wide uppercase">
              <Text field={props.fields.ReviewerName} />
            </div>
            <div className="text-center text-sm leading-normal font-normal">
              <Text field={props.fields.Caption} />
            </div>
          </div>
          <div className="!text-foreground-light text-center text-sm leading-5 font-normal">
            <Text field={props.fields.Description} />
          </div>
          <StarRating rating={props.fields.Rating.value} />
        </div>
      </div>
    </>
  );
};

export default ReviewCard;
